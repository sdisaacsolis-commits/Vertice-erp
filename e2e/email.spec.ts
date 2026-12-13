import { expect, test } from "@playwright/test";

test("la vista previa de correos muestra cada plantilla con la marca", async ({ page }) => {
  await page.goto("/configuracion/correos");
  await expect(page.getByRole("heading", { name: "Plantillas de correo", level: 1 })).toBeVisible();

  const list = page.getByRole("navigation", { name: "Plantillas" });
  await list.getByRole("link", { name: /Confirmación de correo/ }).click();
  await expect(page).toHaveURL(/t=confirmar-correo/);
  await expect(page.getByTestId("email-subject")).toHaveText("Confirma tu correo en Vértice");
  const frame = page.frameLocator('iframe[title="Vista previa: Confirmación de correo"]');
  await expect(frame.getByRole("heading", { name: "Confirma tu correo" })).toBeVisible();
  await expect(frame.getByText("482913", { exact: true })).toBeVisible();

  await list.getByRole("link", { name: /Factura emitida/ }).click();
  await expect(page.getByTestId("email-subject")).toHaveText("Factura A-1088 de Ferretería El Clavo");
});
