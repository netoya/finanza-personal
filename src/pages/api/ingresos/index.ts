import { NextApiRequest, NextApiResponse } from "next";
import { requireAuth } from "@/auth/back/helpers/session";
import { IngresoJsonRepository } from "@/ingresos/back/ingreso/infra/ingreso-json.repository";
import { AsientoJsonRepository } from "@/movimientos/back/movimiento/infra/movimiento-json.repository";
import { CrearIngresoUseCase } from "@/ingresos/back/ingreso/usecase/crear-ingreso";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const userId = requireAuth(req, res);
  if (!userId) return;

  const repo = new IngresoJsonRepository(userId);

  switch (req.method) {
    case "GET": {
      const ingresos = await repo.getAll();
      return res.status(200).json(ingresos);
    }
    case "POST": {
      try {
        const { descripcion, monto, fecha } = req.body;
        const ingreso = { id: "", descripcion, monto: Number(monto), fecha };
        const useCase = new CrearIngresoUseCase(repo);
        await useCase.execute(ingreso);

        // Generar asientos contables del ingreso
        const asientoRepo = new AsientoJsonRepository(userId);
        await asientoRepo.saveMany([
          { id: "", fecha, movimientoId: `ingreso-${ingreso.id}`, cuenta: "Saldo Disponible", debe: ingreso.monto, haber: 0, descripcion: `Ingreso: ${descripcion}` },
          { id: "", fecha, movimientoId: `ingreso-${ingreso.id}`, cuenta: "Ingresos", debe: 0, haber: ingreso.monto, descripcion: `Ingreso: ${descripcion}` },
        ]);

        return res.status(201).json(ingreso);
      } catch (error: any) {
        console.error("Error creating ingreso:", error);
        return res.status(500).json({ error: error.message || "Error al crear ingreso" });
      }
    }
    default:
      res.setHeader("Allow", ["GET", "POST"]);
      return res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}
