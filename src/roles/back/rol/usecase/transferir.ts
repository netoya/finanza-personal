import { RolRepository } from "../domain/rol";
import { AsientoRepository } from "@/movimientos/back/movimiento/domain/movimiento";

interface TransferirInput {
  origenId: string;
  destinoId: string;
  monto: number;
}

export class TransferirUseCase {
  constructor(
    private rolRepo: RolRepository,
    private asientoRepo: AsientoRepository
  ) {}

  async execute(rolId: string, input: TransferirInput): Promise<void> {
    const rol = await this.rolRepo.getById(rolId);
    if (!rol) throw new Error("Rol no encontrado");

    const origen = rol.categorias.find((c) => c.id === input.origenId);
    if (!origen) throw new Error("Categoría origen no encontrada");

    const destino = rol.categorias.find((c) => c.id === input.destinoId);
    if (!destino) throw new Error("Categoría destino no encontrada");

    if (input.origenId === input.destinoId) {
      throw new Error("Origen y destino deben ser diferentes");
    }

    const disponibleOrigen = origen.cuota - origen.gasto + origen.reserva;
    if (input.monto > disponibleOrigen) {
      throw new Error(`Fondos insuficientes en origen. Disponible: ${disponibleOrigen}`);
    }

    origen.cuota -= input.monto;
    destino.cuota += input.monto;

    await this.rolRepo.update(rol);

    const fecha = new Date().toISOString().split("T")[0];
    await this.asientoRepo.saveMany([
      {
        id: "",
        fecha,
        movimientoId: `transferencia-${fecha}`,
        cuenta: `Cupo - ${destino.nombre}`,
        debe: input.monto,
        haber: 0,
        descripcion: `Transferencia desde ${origen.nombre}`,
      },
      {
        id: "",
        fecha,
        movimientoId: `transferencia-${fecha}`,
        cuenta: `Cupo - ${origen.nombre}`,
        debe: 0,
        haber: input.monto,
        descripcion: `Transferencia hacia ${destino.nombre}`,
      },
    ]);
  }
}
