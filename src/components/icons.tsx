/** Stroke icons drawn on a 24px grid. Decorative: labels carry meaning. */
const paths = {
  "erp-odoo":
    "M12 3v4m0 10v4M3 12h4m10 0h4M7.8 7.8 5.6 5.6m12.8 12.8-2.2-2.2m0-8.4 2.2-2.2M5.6 18.4l2.2-2.2M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z",
  "software-platforms":
    "M3 5h18v14H3ZM3 9h18M8 13l-2 2 2 2m8-4 2 2-2 2m-5 0 2-4",
  "cloud-infrastructure":
    "M7 18a4.5 4.5 0 0 1-.6-8.96A6 6 0 0 1 18 9a4.5 4.5 0 0 1-.5 9ZM9 14l3-3 3 3m-3-3v7",
  "automation-reporting": "M4 20V4m0 16h16M8 16v-4m4 4V8m4 8v-6m4 6V6",
  "cybersecurity-governance":
    "M12 3 4 6v6c0 4.5 3.4 7.7 8 9 4.6-1.3 8-4.5 8-9V6Zm-3.5 9 2.5 2.5 4.5-5",
  "ai-data":
    "M9 4h6v4H9Zm-5 12h6v4H4Zm10 0h6v4h-6ZM12 8v4m-5 4v-2a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v2",
  "business-advisory":
    "M3 7h18v12H3ZM8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18",
  "market-opportunity": "M3 17l5-5 4 4 8-8m0 0h-5m5 0v5",
  "supplier-investor-readiness":
    "M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-6 10a6 6 0 0 1 12 0m1-10 2 2 4-4",
  "local-content-compliance": "M7 3h8l4 4v14H7ZM15 3v4h4M10 12h6m-6 4h6",
  "feasibility-research":
    "M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14Zm5-2 5 5M8 11h6m-3-3v6",
  "data-registry":
    "M12 3c4.4 0 8 1.3 8 3s-3.6 3-8 3-8-1.3-8-3 3.6-3 8-3ZM4 6v6c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6",
  "industrial-intelligence": "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm0 4v5l3 3",
  check: "M5 12.5 10 17 19 7",
  invoice: "M6 3h12v18l-3-2-3 2-3-2-3 2ZM9 8h6m-6 4h6m-6 4h3",
  ledger: "M4 5h16v14H4ZM4 10h16M10 10v9",
  lock: "M6 11h12v10H6ZM8 11V8a4 4 0 0 1 8 0v3",
  spark: "M12 3v6m0 6v6M3 12h6m6 0h6",
  user: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-7 9a7 7 0 0 1 14 0",
  chevron: "m6 9 6 6 6-6",
  pin: "M12 21s7-6.1 7-11.5A7 7 0 0 0 5 9.5C5 14.9 12 21 12 21Zm0-9a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z",
  mail: "M3 6h18v12H3Zm0 0 9 7 9-7",
  phone:
    "M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2",
} as const;

export type IconName = keyof typeof paths;

export function Icon({
  name,
  className = "",
}: {
  name: IconName | string;
  className?: string;
}) {
  const d = paths[name as IconName] ?? paths.spark;
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 24 24"
      fill="none"
      className={className}
    >
      <path
        d={d}
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
