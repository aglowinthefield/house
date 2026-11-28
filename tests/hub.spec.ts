import { expect, test } from "@playwright/test";

// Runs against the built site (npm run build first), the same files Pages serves.
test("the hub renders every section in both modes without errors", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  await page.goto("./");
  for (const id of ["principles", "palette", "type", "buttons", "inputs", "components", "pen", "reference", "use"]) {
    await expect(page.locator(`section#${id}`)).toBeVisible();
  }
  await expect(page.locator(".light [data-slot=button]").first()).toBeVisible();
  await expect(page.locator(".dark [data-slot=button]").first()).toBeVisible();
  expect(errors).toEqual([]);
});

test("the sidebar circles the section in view", async ({ page }) => {
  await page.goto("./");
  await page.locator("section#pen").scrollIntoViewIfNeeded();
  await expect(page.getByRole("link", { name: "Pen marks" })).toHaveAttribute("aria-current", "page");
});

test("the registry ships beside the hub", async ({ request }) => {
  for (const name of ["tokens", "button", "drawn", "overlay"]) {
    const res = await request.get(`r/${name}.json`);
    expect(res.ok()).toBe(true);
    const item = await res.json();
    expect(item.name).toBe(name);
    expect(item.files[0].content.length).toBeGreaterThan(0);
  }
});

// Radix sets data-state on open, so an ungated data-[state=…]:animate-* outranks motion-reduce:animate-none.
for (const reducedMotion of ["no-preference", "reduce"] as const) {
  test(`floating layers ${reducedMotion === "reduce" ? "don't animate" : "animate"} with reduced motion ${reducedMotion}`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion });
    await page.goto("./#components");
    await page.locator(".light").getByRole("button", { name: "Hover me" }).first().hover();
    const tooltip = page.locator("[data-slot=tooltip]").first();
    await expect(tooltip).toBeVisible();
    const name = await tooltip.evaluate((el) => getComputedStyle(el).animationName);
    if (reducedMotion === "reduce") expect(name).toBe("none");
    else expect(name).not.toBe("none");
  });
}
