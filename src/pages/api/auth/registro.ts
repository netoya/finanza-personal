import { NextApiRequest, NextApiResponse } from "next";
import { UsuarioJsonRepository } from "@/auth/back/infra/usuario-json.repository";
import { hashPassword, createSessionToken, setSessionCookie } from "@/auth/back/helpers/session";

const repo = new UsuarioJsonRepository();

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "POST") {
    res.setHeader("Allow", ["POST"]);
    return res.status(405).end(`Method ${req.method} Not Allowed`);
  }

  try {
    const { nombre, email, password } = req.body;

    if (!nombre || !email || !password) {
      return res.status(400).json({ error: "Nombre, email y contraseña son requeridos" });
    }

    if (password.length < 4) {
      return res.status(400).json({ error: "La contraseña debe tener al menos 4 caracteres" });
    }

    const existing = await repo.getByEmail(email);
    if (existing) {
      return res.status(400).json({ error: "Ya existe un usuario con ese email" });
    }

    const usuario = {
      id: "",
      nombre,
      email: email.toLowerCase(),
      passwordHash: hashPassword(password),
      createdAt: new Date().toISOString(),
    };

    await repo.save(usuario);

    const token = createSessionToken(usuario.id);
    setSessionCookie(res, token);

    res.status(201).json({
      id: usuario.id,
      nombre: usuario.nombre,
      email: usuario.email,
    });
  } catch (error: any) {
    res.status(500).json({ error: error.message || "Error al registrar usuario" });
  }
}
