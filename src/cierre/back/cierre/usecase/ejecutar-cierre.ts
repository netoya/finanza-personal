import { Cierre, CierreResultado, CierreRepository } from "../domain/cierre";
import { RolRepository } from "@/roles/back/rol/domain/rol";
import { AsientoRepository } from "@/movimientos/back/movimiento/domain/movimiento";

export class EjecutarCierreUseCase {
  constructor(
    private cierreRepo: CierreRepository,
    private rolRepo: RolRepository,
    private asientoRepo: AsientoRepository
  ) {}

  async execute(): Promise<Cierre> {
    const roles = await this.rolRepo.getAll();
    const resultados: CierreResultado[] = [];
    const asientosNuevos: any[] = [];
    const fecha = new Date().toISOString().split("T")[0];

    for (const rol of roles) {
      for (const cat of rol.categorias) {
        const sobrante = cat.cuota - cat.gasto;

        resultados.push({
          rolId: rol.id,
          rolNombre: rol.nombre,
          categoriaId: cat.id,
          categoriaNombre: cat.nombre,
          cuota: cat.cuota,
          gasto: cat.gasto,
          reserva: cat.reserva,
          sobrante: sobrante > 0 ? sobrante : 0,
        });

        if (sobrante > 0) {
          cat.reserva += sobrante;

          asientosNuevos.push(
            {
              id: "",
              fecha,
              movimientoId: "cierre",
              cuenta: `Reserva - ${cat.nombre}`,
              debe: sobrante,
              haber: 0,
              descripcion: `Cierre: sobrante transferido a reserva`,
            },
            {
              id: "",
              fecha,
              movimientoId: "cierre",
              cuenta: `Cupo - ${cat.nombre}`,
              debe: 0,
              haber: sobrante,
              descripcion: `Cierre: cupo sobrante cerrado`,
            }
          );
        }

        cat.gasto = 0;
      }

      await this.rolRepo.update(rol);
    }

    if (asientosNuevos.length > 0) {
      await this.asientoRepo.saveMany(asientosNuevos);
    }

    const totalCuota = resultados.reduce((s, r) => s + r.cuota, 0);
    const totalGasto = resultados.reduce((s, r) => s + r.gasto, 0);
    const totalReserva = resultados.reduce((s, r) => s + r.reserva, 0);
    const totalSobrante = resultados.reduce((s, r) => s + r.sobrante, 0);

    const cierre: Cierre = {
      id: "",
      fecha,
      periodo: new Date().toLocaleDateString("es-AR", { month: "long", year: "numeric" }),
      resultados,
      totalCuota,
      totalGasto,
      totalReserva,
      totalSobrante,
    };

    await this.cierreRepo.save(cierre);
    return cierre;
  }
}
