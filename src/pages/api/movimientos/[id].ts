import { NextApiRequest, NextApiResponse } from "next";
import { requireAuth } from "@/auth/back/helpers/session";
import { RolJsonRepository } from "@/roles/back/rol/infra/rol-json.repository";
import { MovimientoJsonRepository, AsientoJsonRepository } from "@/movimientos/back/movimiento/infra/movimiento-json.repository";
import { EliminarMovimientoUseCase } from "@/movimientos/back/movimiento/usecase/eliminar-movimiento";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const userId = requireAuth(req, res);
  if (!userId) return;

  if (req.method !== "DELETE") {
    res.setHeader("Allow", ["DELETE"]);
    return res.status(405).end(`Method ${req.method} Not Allowed`);
  }

  try {
    const { id } = req.query;
    const movRepo = new MovimientoJsonRepository(userId);
    const asientoRepo = new AsientoJsonRepository(userId);
    const rolRepo = new RolJsonRepository(userId);
    const useCase = new EliminarMovimientoUseCase(movRepo, asientoRepo, rolRepo);
    await useCase.execute(id as string);
    res.status(200).json({ success: true });
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}
