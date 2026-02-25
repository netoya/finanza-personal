import { DatosPeriodoAnterior } from "@/configuracion/back/usecase/obtener-datos-periodo";
import { ConfiguracionNuevoPeriodo } from "@/configuracion/back/usecase/aplicar-configuracion";

const BASE = "/api/configuracion";

export async function fetchDatosPeriodo(): Promise<DatosPeriodoAnterior> {
  const res = await fetch(`${BASE}/periodo`);
  if (!res.ok) throw new Error("Error al obtener datos del período");
  return res.json();
}

export async function aplicarConfiguracion(config: ConfiguracionNuevoPeriodo): Promise<void> {
  const res = await fetch(`${BASE}/aplicar`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(config),
  });
  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.error || "Error al aplicar configuración");
  }
}
