import { Movimiento, MovimientoRepository, Asiento, AsientoRepository } from "../domain/movimiento";

export class ListarMovimientosUseCase {
  constructor(
    private movimientoRepo: MovimientoRepository,
    private asientoRepo: AsientoRepository
  ) {}

  async execute(): Promise<{ movimientos: Movimiento[]; asientos: Asiento[] }> {
    const movimientos = await this.movimientoRepo.getAll();
    const asientos = await this.asientoRepo.getAll();
    return { movimientos, asientos };
  }
}
