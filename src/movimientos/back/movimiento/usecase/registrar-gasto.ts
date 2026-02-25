import { Movimiento, MovimientoRepository, Asiento, AsientoRepository } from "../domain/movimiento";
import { RolRepository } from "@/roles/back/rol/domain/rol";

interface RegistrarGastoInput {
  rolId: string;
  categoriaId: string;
  monto: number;
  descripcion: string;
}

export class RegistrarGastoUseCase {
  constructor(
    private movimientoRepo: MovimientoRepository,
    private asientoRepo: AsientoRepository,
    private rolRepo: RolRepository
  ) {}

  async execute(input: RegistrarGastoInput): Promise<{ movimiento: Movimiento; asientos: Asiento[] }> {
    const rol = await this.rolRepo.getById(input.rolId);
    if (!rol) throw new Error("Rol no encontrado");

    const categoria = rol.categorias.find((c) => c.id === input.categoriaId);
    if (!categoria) throw new Error("Categoría no encontrada");

    const disponible = categoria.cuota - categoria.gasto;
    const totalDisponible = disponible + categoria.reserva;

    if (input.monto > totalDisponible) {
      throw new Error(`Monto excede el cupo + reserva disponible. Disponible: ${disponible}, Reserva: ${categoria.reserva}`);
    }

    const fecha = new Date().toISOString().split("T")[0];

    // Crear el movimiento
    const movimiento: Movimiento = {
      id: "",
      fecha,
      rolId: input.rolId,
      rolNombre: rol.nombre,
      categoriaId: input.categoriaId,
      categoriaNombre: categoria.nombre,
      tipo: "gasto",
      monto: input.monto,
      descripcion: input.descripcion,
    };

    await this.movimientoRepo.save(movimiento);

    // Generar asientos contables (partida doble)
    const asientos: Asiento[] = [
      {
        id: "",
        fecha,
        movimientoId: movimiento.id,
        cuenta: `Gasto - ${categoria.nombre}`,
        debe: input.monto,
        haber: 0,
        descripcion: `Gasto: ${input.descripcion}`,
      },
      {
        id: "",
        fecha,
        movimientoId: movimiento.id,
        cuenta: `Cupo - ${categoria.nombre}`,
        debe: 0,
        haber: input.monto,
        descripcion: `Cupo consumido: ${input.descripcion}`,
      },
    ];

    // Actualizar la categoría en el rol
    if (input.monto <= disponible) {
      categoria.gasto += input.monto;
    } else {
      const excedente = input.monto - disponible;
      categoria.gasto += disponible;
      categoria.reserva -= excedente;

      asientos.push({
        id: "",
        fecha,
        movimientoId: movimiento.id,
        cuenta: `Reserva - ${categoria.nombre}`,
        debe: 0,
        haber: excedente,
        descripcion: `Reserva usada: ${input.descripcion}`,
      });
    }

    await this.rolRepo.update(rol);
    await this.asientoRepo.saveMany(asientos);

    return { movimiento, asientos };
  }
}
