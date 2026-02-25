import { Cierre } from "@/cierre/back/cierre/domain/cierre";

const BASE = "/api/cierres";

export async function fetchCierres(): Promise<Cierre[]> {
  const res = await fetch(BASE);
  if (!res.ok) throw new Error("Error al obtener cierres");
  return res.json();
}

export async function ejecutarCierre(): Promise<Cierre> {
  const res = await fetch(BASE, { method: "POST" });
  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.error || "Error al ejecutar cierre");
  }
  return res.json();
}
