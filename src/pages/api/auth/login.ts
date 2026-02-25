import { NextApiRequest, NextApiResponse } from "next";
import { UsuarioJsonRepository } from "@/auth/back/infra/usuario-json.repository";
import { verifyPassword, createSessionToken, setSessionCookie } from "@/auth/back/helpers/session";

const repo = new UsuarioJsonRepository();

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "POST") {
    res.setHeader("Allow", ["POST"]);
    return res.status(405).end(`Method ${req.method} Not Allowed`);
  }

  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: "Email y contraseña son requeridos" });
    }

    const usuario = await repo.getByEmail(email);
    if (!usuario) {
      return res.status(401).json({ error: "Email o contraseña incorrectos" });
    }

    if (!verifyPassword(password, usuario.passwordHash)) {
      return res.status(401).json({ error: "Email o contraseña incorrectos" });
    }

    const token = createSessionToken(usuario.id);
    setSessionCookie(res, token);

    res.status(200).json({
      id: usuario.id,
      nombre: usuario.nombre,
      email: usuario.email,
    });
  } catch (error: any) {
    res.status(500).json({ error: error.message || "Error al iniciar sesión" });
  }
}
