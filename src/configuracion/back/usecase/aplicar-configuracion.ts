import { IngresoRepository } from "@/ingresos/back/ingreso/domain/ingreso";
import { RolRepository } from "@/roles/back/rol/domain/rol";
import { AsientoRepository } from "@/movimientos/back/movimiento/domain/movimiento";

export interface ConfiguracionNuevoPeriodo {
  ingreso: {
    descripcion: string;
    monto: number;
    fecha: string;
  };
  roles: {
    id: string;
    categorias: {
      id: string;
      nuevaCuota: number;
    }[];
  }[];
}

export class AplicarConfiguracionUseCase {
  constructor(
    private ingresoRepo: IngresoRepository,
    private rolRepo: RolRepository,
    private asientoRepo: AsientoRepository
  ) {}

  async execute(config: ConfiguracionNuevoPeriodo): Promise<void> {
    const fecha = config.ingreso.fecha || new Date().toISOString().split("T")[0];

    // 1. Registrar el ingreso del nuevo período
    const ingreso = {
      id: "",
      descripcion: config.ingreso.descripcion,
      monto: config.ingreso.monto,
      fecha,
    };
    await this.ingresoRepo.save(ingreso);

    // 2. Generar asientos contables del ingreso
    await this.asientoRepo.saveMany([
      {
        id: "",
        fecha,
        movimientoId: `ingreso-${ingreso.id}`,
        cuenta: "Saldo Disponible",
        debe: config.ingreso.monto,
        haber: 0,
        descripcion: `Ingreso período: ${config.ingreso.descripcion}`,
      },
      {
        id: "",
        fecha,
        movimientoId: `ingreso-${ingreso.id}`,
        cuenta: "Ingresos",
        debe: 0,
        haber: config.ingreso.monto,
        descripcion: `Ingreso período: ${config.ingreso.descripcion}`,
      },
    ]);

    // 3. Actualizar cuotas de cada categoría en cada rol
    for (const rolConfig of config.roles) {
      const rol = await this.rolRepo.getById(rolConfig.id);
      if (!rol) continue;

      for (const catConfig of rolConfig.categorias) {
        const cat = rol.categorias.find((c) => c.id === catConfig.id);
        if (!cat) continue;

        const cuotaAnterior = cat.cuota;
        cat.cuota = catConfig.nuevaCuota;

        // Generar asiento de distribución si cambió la cuota
        if (cuotaAnterior !== catConfig.nuevaCuota) {
          const diff = catConfig.nuevaCuota - cuotaAnterior;
          await this.asientoRepo.saveMany([
            {
              id: "",
              fecha,
              movimientoId: `distribucion-${ingreso.id}`,
              cuenta: `Cupo - ${cat.nombre}`,
              debe: diff > 0 ? diff : 0,
              haber: diff < 0 ? Math.abs(diff) : 0,
              descripcion: `Distribución período: ajuste cuota ${cat.nombre}`,
            },
            {
              id: "",
              fecha,
              movimientoId: `distribucion-${ingreso.id}`,
              cuenta: "Saldo Disponible",
              debe: diff < 0 ? Math.abs(diff) : 0,
              haber: diff > 0 ? diff : 0,
              descripcion: `Distribución período: asignación a ${cat.nombre}`,
            },
          ]);
        }
      }

      await this.rolRepo.update(rol);
    }
  }
}
