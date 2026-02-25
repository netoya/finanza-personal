import { NextApiRequest, NextApiResponse } from "next";
import { requireAuth } from "@/auth/back/helpers/session";
import { IngresoJsonRepository } from "@/ingresos/back/ingreso/infra/ingreso-json.repository";
import { EditarIngresoUseCase } from "@/ingresos/back/ingreso/usecase/editar-ingreso";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const userId = requireAuth(req, res);
  if (!userId) return;

  const { id } = req.query;
  const repo = new IngresoJsonRepository(userId);

  switch (req.method) {
    case "PUT": {
      try {
        const useCase = new EditarIngresoUseCase(repo);
        await useCase.execute(id as string, req.body);
        return res.status(200).json({ success: true });
      } catch (error: any) {
        return res.status(400).json({ error: error.message });
      }
    }
    case "DELETE": {
      try {
        await repo.delete(id as string);
        return res.status(200).json({ success: true });
      } catch (error) {
        return res.status(500).json({ error: "Error al eliminar" });
      }
    }
    default:
      res.setHeader("Allow", ["PUT", "DELETE"]);
      return res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}
