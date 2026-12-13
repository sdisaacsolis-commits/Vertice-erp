"use server";

import { redirect } from "next/navigation";

/**
 * Fase 0: vista previa sin autenticación. No lee ni guarda lo capturado.
 * La fase 1 reemplaza esto por inicio de sesión real (sesiones, contraseñas con hash, bloqueo por intentos).
 */
export async function enterPreview(): Promise<void> {
  redirect("/inicio");
}
