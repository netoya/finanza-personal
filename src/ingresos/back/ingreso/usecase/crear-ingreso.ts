import { Ingreso, IngresoRepository } from "../domain/ingreso";

export class CrearIngresoUseCase {
  constructor(private repo: IngresoRepository) {}

  async execute(ingreso: Ingreso): Promise<void> {
    await this.repo.save(ingreso);
  }
}
