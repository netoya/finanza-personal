import { Movimiento, Asiento } from "@/movimientos/back/movimiento/domain/movimiento";

const BASE = "/api/movimientos";

export async function fetchMovimientos(): Promise<{ movimientos: Movimiento[]; asientos: Asiento[] }> {
  const res = await fetch(BASE);
  if (!res.ok) throw new Error("Error al obtener movimientos");
  return res.json();
}

export async function registrarGasto(data: {
  rolId?: string | null;
  categoriaId?: string | null;
  monto: number;
  descripcion: string;
}): Promise<{ movimiento: Movimiento; asientos: Asiento[] }> {
  const res = await fetch(BASE, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.error || "Error al registrar gasto");
  }
  return res.json();
}

export async function asignarMovimiento(id: string, data: {
  rolId: string;
  categoriaId: string;
}): Promise<void> {
  const res = await fetch(`${BASE}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.error || "Error al asignar movimiento");
  }
}

export async function eliminarMovimiento(id: string): Promise<void> {
  const res = await fetch(`${BASE}/${id}`, { method: "DELETE" });
  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.error || "Error al eliminar movimiento");
  }
}
