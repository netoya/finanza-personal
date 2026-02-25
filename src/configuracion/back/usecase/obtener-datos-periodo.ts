import { IngresoRepository } from "@/ingresos/back/ingreso/domain/ingreso";
import { RolRepository } from "@/roles/back/rol/domain/rol";

export interface DatosPeriodoAnterior {
  ingresoAnterior: number;
  roles: {
    id: string;
    nombre: string;
    cuotaTotal: number;
    proporcion: number; // % del total de cuotas
    categorias: {
      id: string;
      nombre: string;
      cuota: number;
      proporcion: number; // % dentro del rol
      gasto: number;
      reserva: number;
    }[];
  }[];
  totalCuotas: number;
}

export class ObtenerDatosPeriodoUseCase {
  constructor(
    private ingresoRepo: IngresoRepository,
    private rolRepo: RolRepository
  ) {}

  async execute(): Promise<DatosPeriodoAnterior> {
    const ingresos = await this.ingresoRepo.getAll();
    const roles = await this.rolRepo.getAll();

    // Total de ingresos del sistema (último ingreso o suma)
    const ingresoAnterior = ingresos.reduce((s, i) => s + i.monto, 0);

    // Total de cuotas asignadas
    const totalCuotas = roles.reduce(
      (s, r) => s + r.categorias.reduce((s2, c) => s2 + c.cuota, 0),
      0
    );

    const rolesData = roles.map((rol) => {
      const cuotaTotal = rol.categorias.reduce((s, c) => s + c.cuota, 0);
      return {
        id: rol.id,
        nombre: rol.nombre,
        cuotaTotal,
        proporcion: totalCuotas > 0 ? cuotaTotal / totalCuotas : 0,
        categorias: rol.categorias.map((cat) => ({
          id: cat.id,
          nombre: cat.nombre,
          cuota: cat.cuota,
          proporcion: cuotaTotal > 0 ? cat.cuota / cuotaTotal : 0,
          gasto: cat.gasto,
          reserva: cat.reserva,
        })),
      };
    });

    return {
      ingresoAnterior,
      roles: rolesData,
      totalCuotas,
    };
  }
}
