import { MovimientoRepository, AsientoRepository } from "../domain/movimiento";
import { RolRepository } from "@/roles/back/rol/domain/rol";

export class EliminarMovimientoUseCase {
  constructor(
    private movimientoRepo: MovimientoRepository,
    private asientoRepo: AsientoRepository,
    private rolRepo: RolRepository
  ) {}

  async execute(id: string): Promise<void> {
    // 1. Obtener el movimiento
    const movimiento = await this.movimientoRepo.getById(id);
    if (!movimiento) throw new Error("Movimiento no encontrado");

    // 2. Revertir el gasto en la categoría (solo si estaba asignado)
    if (movimiento.rolId) {
      const rol = await this.rolRepo.getById(movimiento.rolId);
      if (rol && movimiento.categoriaId) {
        const categoria = rol.categorias.find((c) => c.id === movimiento.categoriaId);
        if (categoria) {
          categoria.gasto = Math.max(0, categoria.gasto - movimiento.monto);
          await this.rolRepo.update(rol);
        }
      }
    }

    // 3. Eliminar asientos asociados
    await this.asientoRepo.deleteByMovimientoId(id);

    // 4. Eliminar el movimiento
    await this.movimientoRepo.delete(id);
  }
}
