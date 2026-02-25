import { connectDB } from "@/shared/infra/mongodb";
import { CierreModel } from "./cierre.model";
import { Cierre, CierreRepository } from "../domain/cierre";

export class CierreJsonRepository implements CierreRepository {
  constructor(private userId: string) {}

  private async connect() { await connectDB(); }

  async getAll(): Promise<Cierre[]> {
    await this.connect();
    const docs = await CierreModel.find({ userId: this.userId }).lean();
    return docs.map(this.toEntity);
  }

  async save(cierre: Cierre): Promise<void> {
    await this.connect();
    const created = await CierreModel.create({
      userId: this.userId,
      fecha: cierre.fecha,
      periodo: cierre.periodo,
      resultados: cierre.resultados,
      totalCuota: cierre.totalCuota,
      totalGasto: cierre.totalGasto,
      totalReserva: cierre.totalReserva,
      totalSobrante: cierre.totalSobrante,
    });
    cierre.id = created._id.toString();
  }

  private toEntity(doc: any): Cierre {
    return {
      id: doc._id.toString(),
      fecha: doc.fecha,
      periodo: doc.periodo,
      resultados: (doc.resultados || []).map((r: any) => ({
        rolId: r.rolId,
        rolNombre: r.rolNombre,
        categoriaId: r.categoriaId,
        categoriaNombre: r.categoriaNombre,
        cuota: r.cuota,
        gasto: r.gasto,
        reserva: r.reserva,
        sobrante: r.sobrante,
      })),
      totalCuota: doc.totalCuota,
      totalGasto: doc.totalGasto,
      totalReserva: doc.totalReserva,
      totalSobrante: doc.totalSobrante,
    };
  }
}
