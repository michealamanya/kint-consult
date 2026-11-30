import { test, expect } from "@playwright/test";
import { settle } from "./settle";

test.setTimeout(90000);

test("main menu matches the redesign and secondary pages sit in the footer", async ({
  page,
}) => {
  await page.goto("/");
  const header = page.locator(".site-header");
  const nav = header.getByRole("navigation", { name: "Main navigation" });
  for (const name of [
    "Services",
    "Industries",
    "Our work",
    "About",
    "Insights",
  ])
    await expect(nav.getByRole("link", { name, exact: true })).toBeVisible();
  await expect(header.getByRole("button", { name: "More" })).toHaveCount(0);
  const footer = page.locator("footer");
  for (const name of ["Partners", "Careers", "KINT Intelligence"]) {
    await expect(nav.getByRole("link", { name, exact: true })).toHaveCount(0);
    await expect(footer.getByRole("link", { name, exact: true })).toBeVisible();
  }
  await footer.getByRole("link", { name: "Partners", exact: true }).click();
  await expect(page).toHaveURL(/\/partners$/);
  await page.setViewportSize({ width: 390, height: 844 });
  await header.getByRole("button", { name: "Menu", exact: true }).click();
  await page.screenshot({ path: ".qa/header-menu-mobile.png" });
  await nav.getByRole("link", { name: "Our work", exact: true }).click();
  await expect(page).toHaveURL(/\/projects$/);
  await expect(
    header.getByRole("button", { name: "Menu", exact: true }),
  ).toHaveAttribute("aria-expanded", "false");
});

test("cards fit their grids and align actions at mobile and desktop sizes", async ({
  page,
}) => {
  test.setTimeout(180000);
  for (const width of [390, 1280, 1920]) {
    await page.setViewportSize({ width, height: 1000 });
    for (const route of [
      "/",
      "/solutions",
      "/industries",
      "/intelligence",
      "/insights",
    ]) {
      await page.goto(route);
      await page.evaluate(() => document.fonts.ready);
      const images = page.locator(
        ".topic-list img,.insight-grid img,.grid-4 img,.hero-photo",
      );
      await images.evaluateAll((elements) =>
        elements.forEach((element) => {
          (element as HTMLImageElement).loading = "eager";
        }),
      );
      await expect
        .poll(
          () =>
            images.evaluateAll((elements) =>
              elements
                .filter(
                  (element) =>
                    !(element as HTMLImageElement).complete ||
                    !(element as HTMLImageElement).naturalWidth,
                )
                .map((element) =>
                  (element as HTMLImageElement).getAttribute("src"),
                ),
            ),
          {
            timeout: 45000,
            message: `Card artwork loads on ${route} at ${width}px`,
          },
        )
        .toEqual([]);
      await settle(page);
      const issues = await page.evaluate(() => {
        const problems: string[] = [];
        for (const grid of document.querySelectorAll(
          ".topic-list,.insight-grid,.grid-3,.grid-4,.work-grid,.service-groups",
        )) {
          const cards = Array.from(grid.children).filter((el) =>
            el.matches(".topic-link,.insight-item,.card"),
          );
          const rows = new Map<number, number[]>();
          for (const card of cards) {
            const rect = card.getBoundingClientRect();
            if (card.scrollWidth > card.clientWidth + 1)
              problems.push("Card content overflows");
            if (rect.left < 0 || rect.right > innerWidth + 1)
              problems.push("Card outside viewport");
            const key = Math.round(rect.top);
            rows.set(key, [...(rows.get(key) || []), rect.height]);
          }
          for (const heights of rows.values())
            if (Math.max(...heights) - Math.min(...heights) > 2)
              problems.push("Unequal card heights in a row");
          const actions = cards.map((card) =>
            card
              .querySelector(".text-link,.card-footer")
              ?.getBoundingClientRect(),
          );
          if (grid.matches(".insight-grid,.grid-3,.work-grid")) {
            // Actions line up across each visual row of cards.
            const actionRows = new Map<number, number[]>();
            cards.forEach((card, index) => {
              const action = actions[index];
              if (!action) return;
              const key = Math.round(card.getBoundingClientRect().top);
              actionRows.set(key, [
                ...(actionRows.get(key) || []),
                action.bottom,
              ]);
            });
            for (const bottoms of actionRows.values())
              if (Math.max(...bottoms) - Math.min(...bottoms) > 2)
                problems.push("Card actions are misaligned");
          }
        }
        return problems;
      });
      expect(issues, `${route} at ${width}px`).toEqual([]);
      if (
        (width === 390 || width === 1280) &&
        (route === "/solutions" || route === "/insights")
      ) {
        await page
          .locator(route === "/solutions" ? ".topic-card" : ".insight-item")
          .first()
          .screenshot({
            path: `.qa/final-${route.slice(1)}-card-${width}.png`,
            style: ".site-header {visibility:hidden}",
          });
      }
    }
  }
});
