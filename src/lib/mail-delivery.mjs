/** Server-side transport. Never import this module into a client component. */
import {
  createHash,
  createPrivateKey,
  randomUUID,
  sign,
  X509Certificate,
} from "node:crypto";
import { readFileSync } from "node:fs";

function certificateConfigured(env) {
  return Boolean(env.M365_CERTIFICATE_PATH && env.M365_PRIVATE_KEY_PATH);
}

export function graphReady(env = process.env) {
  return Boolean(
    /^[a-f\d-]{36}$/i.test(env.M365_TENANT_ID || "") &&
    env.M365_CLIENT_ID &&
    (env.M365_CLIENT_SECRET || certificateConfigured(env)) &&
    env.M365_SENDER &&
    env.CONTACT_RECIPIENT,
  );
}

const base64url = (value) => Buffer.from(value).toString("base64url");

/**
 * Builds a signed client assertion (RFC 7523) for certificate-based app
 * authentication, the same method KINT Accounts uses for Microsoft Graph.
 */
export function clientAssertion(env, now = Date.now(), read = readFileSync) {
  const certificate = new X509Certificate(read(env.M365_CERTIFICATE_PATH));
  const key = createPrivateKey(read(env.M365_PRIVATE_KEY_PATH));
  const header = {
    alg: "PS256",
    typ: "JWT",
    "x5t#S256": createHash("sha256")
      .update(certificate.raw)
      .digest("base64url"),
  };
  const seconds = Math.floor(now / 1000);
  const payload = {
    aud: `https://login.microsoftonline.com/${env.M365_TENANT_ID}/oauth2/v2.0/token`,
    iss: env.M365_CLIENT_ID,
    sub: env.M365_CLIENT_ID,
    jti: randomUUID(),
    nbf: seconds - 30,
    iat: seconds,
    exp: seconds + 300,
  };
  const unsigned = `${base64url(JSON.stringify(header))}.${base64url(JSON.stringify(payload))}`;
  const signature = sign("sha256", Buffer.from(unsigned), {
    key,
    padding: 6, // RSA_PKCS1_PSS_PADDING
    saltLength: 32,
  });
  return `${unsigned}.${signature.toString("base64url")}`;
}

function tokenRequest(env) {
  const body = {
    client_id: env.M365_CLIENT_ID,
    scope: "https://graph.microsoft.com/.default",
    grant_type: "client_credentials",
  };
  if (env.M365_CLIENT_SECRET)
    return { ...body, client_secret: env.M365_CLIENT_SECRET };
  return {
    ...body,
    client_assertion_type:
      "urn:ietf:params:oauth:client-assertion-type:jwt-bearer",
    client_assertion: clientAssertion(env),
  };
}

export async function deliverEnquiry(
  enquiry,
  env = process.env,
  transport = fetch,
) {
  const options = { signal: AbortSignal.timeout(10000), redirect: "error" };
  if (graphReady(env)) {
    const auth = await transport(
      `https://login.microsoftonline.com/${env.M365_TENANT_ID}/oauth2/v2.0/token`,
      {
        ...options,
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(tokenRequest(env)),
      },
    );
    if (!auth.ok) throw new Error("Mail authentication unavailable");
    const token = await auth.json();
    if (typeof token.access_token !== "string" || !token.access_token)
      throw new Error("Mail authentication invalid");
    const content = [
      `Reference: ${enquiry.reference}`,
      `Submitted: ${enquiry.submittedAt}`,
      `Name: ${enquiry.name}`,
      `Email: ${enquiry.email}`,
      `Phone: ${enquiry.phone || "Not supplied"}`,
      `Organisation: ${enquiry.organisation || "Not supplied"}`,
      `Area: ${enquiry.area}`,
      `Privacy notice acknowledged: ${enquiry.consent === true ? "Yes" : "No"}`,
      "",
      enquiry.message,
    ].join("\n");
    const sent = await transport(
      `https://graph.microsoft.com/v1.0/users/${encodeURIComponent(env.M365_SENDER)}/sendMail`,
      {
        ...options,
        signal: AbortSignal.timeout(10000),
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token.access_token}`,
        },
        body: JSON.stringify({
          message: {
            subject: `KINT website enquiry · ${enquiry.reference}`,
            body: { contentType: "Text", content },
            toRecipients: [
              { emailAddress: { address: env.CONTACT_RECIPIENT } },
            ],
            replyTo: [
              { emailAddress: { address: enquiry.email, name: enquiry.name } },
            ],
          },
          saveToSentItems: true,
        }),
      },
    );
    if (sent.status !== 202) throw new Error("Mail submission unavailable");
    return;
  }
  const url = new URL(env.CONTACT_WEBHOOK_URL || "");
  if (url.protocol !== "https:" || !env.CONTACT_WEBHOOK_TOKEN)
    throw new Error("Mail transport not configured");
  const result = await transport(url.href, {
    ...options,
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${env.CONTACT_WEBHOOK_TOKEN}`,
    },
    body: JSON.stringify(enquiry),
  });
  if (!result.ok) throw new Error("Receiver unavailable");
}
