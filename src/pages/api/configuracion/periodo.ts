import { NextApiRequest, NextApiResponse } from "next";
import { requireAuth } from "@/auth/back/helpers/session";
import { IngresoJsonRepository } from "@/ingresos/back/ingreso/infra/ingreso-json.repository";
import { RolJsonRepository } from "@/roles/back/rol/infra/rol-json.repository";
import { ObtenerDatosPeriodoUseCase } from "@/configuracion/back/usecase/obtener-datos-periodo";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const userId = requireAuth(req, res);
  if (!userId) return;

  if (req.method !== "GET") {
    res.setHeader("Allow", ["GET"]);
    return res.status(405).end(`Method ${req.method} Not Allowed`);
  }

  try {
    const useCase = new ObtenerDatosPeriodoUseCase(
      new IngresoJsonRepository(userId),
      new RolJsonRepository(userId)
    );
    const datos = await useCase.execute();
    res.status(200).json(datos);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}
