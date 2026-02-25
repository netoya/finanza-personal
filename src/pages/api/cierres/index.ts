import { NextApiRequest, NextApiResponse } from "next";
import { requireAuth } from "@/auth/back/helpers/session";
import { CierreJsonRepository } from "@/cierre/back/cierre/infra/cierre-json.repository";
import { RolJsonRepository } from "@/roles/back/rol/infra/rol-json.repository";
import { AsientoJsonRepository } from "@/movimientos/back/movimiento/infra/movimiento-json.repository";
import { ListarCierresUseCase } from "@/cierre/back/cierre/usecase/listar-cierres";
import { EjecutarCierreUseCase } from "@/cierre/back/cierre/usecase/ejecutar-cierre";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const userId = requireAuth(req, res);
  if (!userId) return;

  switch (req.method) {
    case "GET": {
      const useCase = new ListarCierresUseCase(new CierreJsonRepository(userId));
      const cierres = await useCase.execute();
      return res.status(200).json(cierres);
    }
    case "POST": {
      try {
        const useCase = new EjecutarCierreUseCase(
          new CierreJsonRepository(userId),
          new RolJsonRepository(userId),
          new AsientoJsonRepository(userId)
        );
        const cierre = await useCase.execute();
        return res.status(201).json(cierre);
      } catch (error: any) {
        return res.status(500).json({ error: error.message || "Error al ejecutar cierre" });
      }
    }
    default:
      res.setHeader("Allow", ["GET", "POST"]);
      return res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}
