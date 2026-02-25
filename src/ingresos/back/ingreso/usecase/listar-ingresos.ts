import { Ingreso, IngresoRepository } from "../domain/ingreso";

export class ListarIngresosUseCase {
  constructor(private repo: IngresoRepository) {}

  async execute(): Promise<Ingreso[]> {
    return this.repo.getAll();
  }
}
