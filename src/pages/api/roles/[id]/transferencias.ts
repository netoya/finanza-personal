import { NextApiRequest, NextApiResponse } from "next";
import { requireAuth } from "@/auth/back/helpers/session";
import { RolJsonRepository } from "@/roles/back/rol/infra/rol-json.repository";
import { AsientoJsonRepository } from "@/movimientos/back/movimiento/infra/movimiento-json.repository";
import { TransferirUseCase } from "@/roles/back/rol/usecase/transferir";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const userId = requireAuth(req, res);
  if (!userId) return;

  if (req.method !== "POST") {
    res.setHeader("Allow", ["POST"]);
    return res.status(405).end(`Method ${req.method} Not Allowed`);
  }

  try {
    const { id } = req.query;
    const rolRepo = new RolJsonRepository(userId);
    const asientoRepo = new AsientoJsonRepository(userId);
    const useCase = new TransferirUseCase(rolRepo, asientoRepo);
    await useCase.execute(id as string, {
      origenId: req.body.origenId,
      destinoId: req.body.destinoId,
      monto: Number(req.body.monto),
    });
    res.status(200).json({ success: true });
  } catch (error: any) {
    res.status(400).json({ error: error.message || "Error al transferir" });
  }
}
