import { NextApiRequest, NextApiResponse } from "next";
import { requireAuth } from "@/auth/back/helpers/session";
import { RolJsonRepository } from "@/roles/back/rol/infra/rol-json.repository";
import { MovimientoJsonRepository, AsientoJsonRepository } from "@/movimientos/back/movimiento/infra/movimiento-json.repository";
import { AsignarMovimientoUseCase } from "@/movimientos/back/movimiento/usecase/asignar-movimiento";
import { EliminarMovimientoUseCase } from "@/movimientos/back/movimiento/usecase/eliminar-movimiento";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const userId = requireAuth(req, res);
  if (!userId) return;

  const { id } = req.query;

  switch (req.method) {
    case "PUT": {
      try {
        const movRepo = new MovimientoJsonRepository(userId);
        const asientoRepo = new AsientoJsonRepository(userId);
        const rolRepo = new RolJsonRepository(userId);
        const useCase = new AsignarMovimientoUseCase(movRepo, asientoRepo, rolRepo);
        await useCase.execute({
          movimientoId: id as string,
          rolId: req.body.rolId,
          categoriaId: req.body.categoriaId,
        });
        res.status(200).json({ success: true });
      } catch (error: any) {
        res.status(400).json({ error: error.message });
      }
      break;
    }
    case "DELETE": {
      try {
        const movRepo = new MovimientoJsonRepository(userId);
        const asientoRepo = new AsientoJsonRepository(userId);
        const rolRepo = new RolJsonRepository(userId);
        const useCase = new EliminarMovimientoUseCase(movRepo, asientoRepo, rolRepo);
        await useCase.execute(id as string);
        res.status(200).json({ success: true });
      } catch (error: any) {
        res.status(400).json({ error: error.message });
      }
      break;
    }
    default:
      res.setHeader("Allow", ["PUT", "DELETE"]);
      res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}
