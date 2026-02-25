import { NextApiRequest, NextApiResponse } from "next";
import { requireAuth } from "@/auth/back/helpers/session";
import { RolJsonRepository } from "@/roles/back/rol/infra/rol-json.repository";
import { AgregarCategoriaUseCase } from "@/roles/back/rol/usecase/agregar-categoria";
import { EditarCategoriaUseCase } from "@/roles/back/rol/usecase/editar-categoria";
import { EliminarCategoriaUseCase } from "@/roles/back/rol/usecase/eliminar-categoria";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const userId = requireAuth(req, res);
  if (!userId) return;

  const { id } = req.query;
  const repo = new RolJsonRepository(userId);

  switch (req.method) {
    case "POST": {
      try {
        const useCase = new AgregarCategoriaUseCase(repo);
        await useCase.execute(id as string, req.body);
        return res.status(201).json({ success: true });
      } catch (error: any) {
        return res.status(400).json({ error: error.message });
      }
    }
    case "PUT": {
      try {
        const { categoriaId, nombre, cuota } = req.body;
        const useCase = new EditarCategoriaUseCase(repo);
        await useCase.execute(id as string, categoriaId, { nombre, cuota });
        return res.status(200).json({ success: true });
      } catch (error: any) {
        return res.status(400).json({ error: error.message });
      }
    }
    case "DELETE": {
      try {
        const useCase = new EliminarCategoriaUseCase(repo);
        await useCase.execute(id as string, req.body.categoriaId);
        return res.status(200).json({ success: true });
      } catch (error: any) {
        return res.status(400).json({ error: error.message });
      }
    }
    default:
      res.setHeader("Allow", ["POST", "PUT", "DELETE"]);
      return res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}
