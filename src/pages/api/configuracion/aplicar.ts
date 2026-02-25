import { NextApiRequest, NextApiResponse } from "next";
import { requireAuth } from "@/auth/back/helpers/session";
import { IngresoJsonRepository } from "@/ingresos/back/ingreso/infra/ingreso-json.repository";
import { RolJsonRepository } from "@/roles/back/rol/infra/rol-json.repository";
import { AsientoJsonRepository } from "@/movimientos/back/movimiento/infra/movimiento-json.repository";
import { AplicarConfiguracionUseCase } from "@/configuracion/back/usecase/aplicar-configuracion";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const userId = requireAuth(req, res);
  if (!userId) return;

  if (req.method !== "POST") {
    res.setHeader("Allow", ["POST"]);
    return res.status(405).end(`Method ${req.method} Not Allowed`);
  }

  try {
    const useCase = new AplicarConfiguracionUseCase(
      new IngresoJsonRepository(userId),
      new RolJsonRepository(userId),
      new AsientoJsonRepository(userId)
    );
    await useCase.execute(req.body);
    res.status(200).json({ success: true });
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}
