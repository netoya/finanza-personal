import { Rol } from "@/roles/back/rol/domain/rol";

const BASE = "/api/roles";

export async function fetchRoles(): Promise<Rol[]> {
  const res = await fetch(BASE);
  if (!res.ok) throw new Error("Error al obtener roles");
  return res.json();
}

export async function fetchRol(id: string): Promise<Rol> {
  const res = await fetch(`${BASE}/${id}`);
  if (!res.ok) throw new Error("Error al obtener rol");
  return res.json();
}

export async function crearRol(data: { nombre: string }): Promise<Rol> {
  const res = await fetch(BASE, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Error al crear rol");
  return res.json();
}

export async function editarRol(id: string, data: { nombre: string }): Promise<void> {
  const res = await fetch(`${BASE}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Error al editar rol");
}

export async function eliminarRol(id: string): Promise<void> {
  const res = await fetch(`${BASE}/${id}`, { method: "DELETE" });
  if (!res.ok) throw new Error("Error al eliminar rol");
}

export async function agregarCategoria(rolId: string, data: { nombre: string; cuota: number }) {
  const res = await fetch(`${BASE}/${rolId}/categorias`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Error al agregar categoría");
  return res.json();
}

export async function editarCategoria(rolId: string, categoriaId: string, data: { nombre?: string; cuota?: number }) {
  const res = await fetch(`${BASE}/${rolId}/categorias`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ categoriaId, ...data }),
  });
  if (!res.ok) throw new Error("Error al editar categoría");
}

export async function eliminarCategoria(rolId: string, categoriaId: string) {
  const res = await fetch(`${BASE}/${rolId}/categorias`, {
    method: "DELETE",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ categoriaId }),
  });
  if (!res.ok) throw new Error("Error al eliminar categoría");
}

export async function transferir(rolId: string, data: { origenId: string; destinoId: string; monto: number }) {
  const res = await fetch(`${BASE}/${rolId}/transferencias`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.error || "Error al transferir");
  }
  return res.json();
}
