import { expect, test } from "@playwright/test";

test("en celular el menú se abre, navega y se cierra", async ({ page }) => {
  await page.goto("/inicio");
  await page.getByRole("button", { name: "Abrir menú" }).click();
  const menu = page.getByRole("dialog", { name: "Menú" });
  await expect(menu).toBeVisible();
  await menu.getByRole("link", { name: /Inventario/ }).click();
  await expect(page).toHaveURL(/\/inventario$/);
  await expect(menu).toBeHidden();
  await expect(page.getByText("Llega en la fase 2")).toBeVisible();
});
