import { NextApiRequest, NextApiResponse } from "next";
import { requireAuth } from "@/auth/back/helpers/session";
import { RolJsonRepository } from "@/roles/back/rol/infra/rol-json.repository";
import { CrearRolUseCase } from "@/roles/back/rol/usecase/crear-rol";
import { ListarRolesUseCase } from "@/roles/back/rol/usecase/listar-roles";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const userId = requireAuth(req, res);
  if (!userId) return;

  const repo = new RolJsonRepository(userId);

  switch (req.method) {
    case "GET": {
      const useCase = new ListarRolesUseCase(repo);
      const roles = await useCase.execute();
      return res.status(200).json(roles);
    }
    case "POST": {
      try {
        const useCase = new CrearRolUseCase(repo);
        await useCase.execute(req.body);
        return res.status(201).json({ success: true });
      } catch (error) {
        return res.status(500).json({ error: "Error al crear rol" });
      }
    }
    default:
      res.setHeader("Allow", ["GET", "POST"]);
      return res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}
