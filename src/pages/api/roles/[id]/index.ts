import { NextApiRequest, NextApiResponse } from "next";
import { requireAuth } from "@/auth/back/helpers/session";
import { RolJsonRepository } from "@/roles/back/rol/infra/rol-json.repository";
import { ObtenerRolUseCase } from "@/roles/back/rol/usecase/obtener-rol";
import { EditarRolUseCase } from "@/roles/back/rol/usecase/editar-rol";
import { EliminarRolUseCase } from "@/roles/back/rol/usecase/eliminar-rol";
import { AgregarCategoriaUseCase } from "@/roles/back/rol/usecase/agregar-categoria";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const userId = requireAuth(req, res);
  if (!userId) return;

  const { id } = req.query;
  const repo = new RolJsonRepository(userId);

  switch (req.method) {
    case "GET": {
      try {
        const useCase = new ObtenerRolUseCase(repo);
        const rol = await useCase.execute(id as string);
        return res.status(200).json(rol);
      } catch (error: any) {
        return res.status(404).json({ error: error.message });
      }
    }
    case "PUT": {
      try {
        const useCase = new EditarRolUseCase(repo);
        await useCase.execute(id as string, req.body);
        return res.status(200).json({ success: true });
      } catch (error: any) {
        return res.status(400).json({ error: error.message });
      }
    }
    case "DELETE": {
      try {
        const useCase = new EliminarRolUseCase(repo);
        await useCase.execute(id as string);
        return res.status(200).json({ success: true });
      } catch (error: any) {
        return res.status(400).json({ error: error.message });
      }
    }
    default:
      res.setHeader("Allow", ["GET", "PUT", "DELETE"]);
      return res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}
