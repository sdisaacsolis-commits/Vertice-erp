import { expect, test } from "@playwright/test";

test("la raíz lleva al inicio de sesión con la marca Vértice", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveURL(/\/login$/);
  await expect(page).toHaveTitle("Iniciar sesión · Vértice ERP");
  await expect(page.getByRole("heading", { name: "Inicia sesión" })).toBeVisible();
  await expect(page.getByRole("note")).toContainText("Vista previa (fase 0)");
});

test("la vista previa entra al shell y muestra los módulos con su fase", async ({ page }) => {
  await page.goto("/login");
  await page.getByRole("button", { name: "Entrar a la vista previa" }).click();
  await expect(page).toHaveURL(/\/inicio$/);
  await expect(page.getByRole("heading", { name: "Bienvenido a Vértice" })).toBeVisible();

  const nav = page.getByRole("navigation", { name: "Módulos" });
  await nav.getByRole("link", { name: /Facturas CFDI/ }).click();
  await expect(page).toHaveURL(/\/facturacion$/);
  await expect(page.getByRole("heading", { name: "Facturas CFDI" })).toBeVisible();
  await expect(page.getByText("Llega en la fase 5")).toBeVisible();
  await expect(nav.getByRole("link", { name: /Facturas CFDI/ })).toHaveAttribute("aria-current", "page");
});

test("una ruta desconocida muestra la página de no encontrado", async ({ page }) => {
  const res = await page.goto("/esto-no-existe");
  expect(res?.status()).toBe(404);
  await expect(page.getByRole("heading", { name: "Página no encontrada" })).toBeVisible();
});

test("health responde y verifica la base", async ({ request }) => {
  const res = await request.get("/api/health?deep=1");
  expect(res.ok()).toBe(true);
  expect(await res.json()).toMatchObject({ status: "ok", database: { status: "ok" } });
});
