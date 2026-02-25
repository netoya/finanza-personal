import { IngresoRepository } from "../domain/ingreso";

export class EliminarIngresoUseCase {
  constructor(private repo: IngresoRepository) {}

  async execute(id: string): Promise<void> {
    await this.repo.delete(id);
  }
}
