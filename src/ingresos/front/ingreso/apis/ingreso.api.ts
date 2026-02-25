import { Ingreso } from "@/ingresos/back/ingreso/domain/ingreso";

const BASE = "/api/ingresos";

export async function fetchIngresos(): Promise<Ingreso[]> {
  const res = await fetch(BASE);
  if (!res.ok) throw new Error("Error al obtener ingresos");
  return res.json();
}

export async function crearIngreso(data: { descripcion: string; monto: number; fecha: string }): Promise<Ingreso> {
  const res = await fetch(BASE, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Error al crear ingreso");
  return res.json();
}

export async function editarIngreso(id: string, data: { descripcion: string; monto: number; fecha: string }): Promise<Ingreso> {
  const res = await fetch(`${BASE}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Error al editar ingreso");
  return res.json();
}

export async function eliminarIngreso(id: string): Promise<void> {
  const res = await fetch(`${BASE}/${id}`, { method: "DELETE" });
  if (!res.ok) throw new Error("Error al eliminar ingreso");
}
