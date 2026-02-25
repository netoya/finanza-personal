import { MovimientoRepository, AsientoRepository } from "../domain/movimiento";
import { RolRepository } from "@/roles/back/rol/domain/rol";

interface AsignarInput {
  movimientoId: string;
  rolId: string;
  categoriaId: string;
}

export class AsignarMovimientoUseCase {
  constructor(
    private movimientoRepo: MovimientoRepository,
    private asientoRepo: AsientoRepository,
    private rolRepo: RolRepository
  ) {}

  async execute(input: AsignarInput): Promise<void> {
    const movimiento = await this.movimientoRepo.getById(input.movimientoId);
    if (!movimiento) throw new Error("Movimiento no encontrado");

    if (movimiento.rolId) {
      throw new Error("Este movimiento ya está asignado");
    }

    const rol = await this.rolRepo.getById(input.rolId);
    if (!rol) throw new Error("Rol no encontrado");

    const categoria = rol.categorias.find((c) => c.id === input.categoriaId);
    if (!categoria) throw new Error("Categoría no encontrada");

    const disponible = categoria.cuota - categoria.gasto;
    const totalDisponible = disponible + categoria.reserva;

    if (movimiento.monto > totalDisponible) {
      throw new Error(`Monto excede el cupo + reserva. Disponible: ${disponible}, Reserva: ${categoria.reserva}`);
    }

    // Actualizar movimiento con la asignación
    movimiento.rolId = input.rolId;
    movimiento.rolNombre = rol.nombre;
    movimiento.categoriaId = input.categoriaId;
    movimiento.categoriaNombre = categoria.nombre;
    await this.movimientoRepo.update(movimiento);

    // Borrar asientos genéricos y crear los correctos
    await this.asientoRepo.deleteByMovimientoId(movimiento.id);

    const fecha = movimiento.fecha;
    const asientos = [
      {
        id: "",
        fecha,
        movimientoId: movimiento.id,
        cuenta: `Gasto - ${categoria.nombre}`,
        debe: movimiento.monto,
        haber: 0,
        descripcion: `Gasto asignado: ${movimiento.descripcion}`,
      },
      {
        id: "",
        fecha,
        movimientoId: movimiento.id,
        cuenta: `Cupo - ${categoria.nombre}`,
        debe: 0,
        haber: movimiento.monto,
        descripcion: `Cupo consumido: ${movimiento.descripcion}`,
      },
    ];

    // Afectar cupo
    if (movimiento.monto <= disponible) {
      categoria.gasto += movimiento.monto;
    } else {
      const excedente = movimiento.monto - disponible;
      categoria.gasto += disponible;
      categoria.reserva -= excedente;

      asientos.push({
        id: "",
        fecha,
        movimientoId: movimiento.id,
        cuenta: `Reserva - ${categoria.nombre}`,
        debe: 0,
        haber: excedente,
        descripcion: `Reserva usada: ${movimiento.descripcion}`,
      });
    }

    await this.rolRepo.update(rol);
    await this.asientoRepo.saveMany(asientos);
  }
}
