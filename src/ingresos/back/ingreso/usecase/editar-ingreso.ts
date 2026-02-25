import { Ingreso, IngresoRepository } from "../domain/ingreso";

export class EditarIngresoUseCase {
  constructor(private repo: IngresoRepository) {}

  async execute(id: string, data: { descripcion?: string; monto?: number; fecha?: string }): Promise<Ingreso> {
    const ingreso = await this.repo.getById(id);
    if (!ingreso) throw new Error("Ingreso no encontrado");
    if (data.descripcion !== undefined) ingreso.descripcion = data.descripcion;
    if (data.monto !== undefined) ingreso.monto = data.monto;
    if (data.fecha !== undefined) ingreso.fecha = data.fecha;
    await this.repo.update(ingreso);
    return ingreso;
  }
}
