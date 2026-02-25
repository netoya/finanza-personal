import { NextApiRequest, NextApiResponse } from "next";
import { getUserIdFromRequest } from "@/auth/back/helpers/session";
import { UsuarioJsonRepository } from "@/auth/back/infra/usuario-json.repository";

const repo = new UsuarioJsonRepository();

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "GET") {
    res.setHeader("Allow", ["GET"]);
    return res.status(405).end(`Method ${req.method} Not Allowed`);
  }

  const userId = getUserIdFromRequest(req);
  if (!userId) {
    return res.status(401).json({ error: "No autenticado" });
  }

  const usuario = await repo.getById(userId);
  if (!usuario) {
    return res.status(401).json({ error: "Usuario no encontrado" });
  }

  res.status(200).json({
    id: usuario.id,
    nombre: usuario.nombre,
    email: usuario.email,
  });
}
