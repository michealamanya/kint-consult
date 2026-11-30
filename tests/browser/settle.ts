import type { Page } from "@playwright/test";

/**
 * Shows every scroll-reveal element and waits for its transition to finish,
 * so audits and measurements see the settled page rather than a fade-in.
 */
export async function settle(page: Page) {
  await page.mouse.move(0, 0);
  await page.evaluate(async () => {
    document
      .querySelectorAll("[data-reveal]")
      .forEach((element) => element.classList.add("is-visible"));
    await document.fonts.ready;
    await new Promise((resolve) => setTimeout(resolve, 1300));
  });
  return page;
}
