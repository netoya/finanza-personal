import { NextApiRequest, NextApiResponse } from "next";
import { requireAuth } from "@/auth/back/helpers/session";
import { RolJsonRepository } from "@/roles/back/rol/infra/rol-json.repository";
import { MovimientoJsonRepository, AsientoJsonRepository } from "@/movimientos/back/movimiento/infra/movimiento-json.repository";
import { RegistrarGastoUseCase } from "@/movimientos/back/movimiento/usecase/registrar-gasto";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const userId = requireAuth(req, res);
  if (!userId) return;

  const movRepo = new MovimientoJsonRepository(userId);
  const asientoRepo = new AsientoJsonRepository(userId);

  switch (req.method) {
    case "GET": {
      const movimientos = await movRepo.getAll();
      const asientos = await asientoRepo.getAll();
      return res.status(200).json({ movimientos, asientos });
    }
    case "POST": {
      try {
        const rolRepo = new RolJsonRepository(userId);
        const useCase = new RegistrarGastoUseCase(movRepo, asientoRepo, rolRepo);
        const result = await useCase.execute(req.body);
        return res.status(201).json(result);
      } catch (error: any) {
        return res.status(400).json({ error: error.message });
      }
    }
    default:
      res.setHeader("Allow", ["GET", "POST"]);
      return res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}
