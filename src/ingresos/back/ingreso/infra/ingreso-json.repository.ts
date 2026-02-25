import { connectDB } from "@/shared/infra/mongodb";
import { IngresoModel } from "./ingreso.model";
import { Ingreso, IngresoRepository } from "../domain/ingreso";

export class IngresoJsonRepository implements IngresoRepository {
  constructor(private userId: string) {}

  private async connect() { await connectDB(); }

  async getAll(): Promise<Ingreso[]> {
    await this.connect();
    const docs = await IngresoModel.find({ userId: this.userId }).lean();
    return docs.map(this.toEntity);
  }

  async getById(id: string): Promise<Ingreso | null> {
    await this.connect();
    const doc = await IngresoModel.findOne({ _id: id, userId: this.userId }).lean();
    return doc ? this.toEntity(doc) : null;
  }

  async save(ingreso: Ingreso): Promise<void> {
    await this.connect();
    const created = await IngresoModel.create({
      userId: this.userId,
      descripcion: ingreso.descripcion,
      monto: ingreso.monto,
      fecha: ingreso.fecha,
    });
    ingreso.id = created._id.toString();
  }

  async update(ingreso: Ingreso): Promise<void> {
    await this.connect();
    await IngresoModel.findOneAndUpdate(
      { _id: ingreso.id, userId: this.userId },
      { descripcion: ingreso.descripcion, monto: ingreso.monto, fecha: ingreso.fecha }
    );
  }

  async delete(id: string): Promise<void> {
    await this.connect();
    await IngresoModel.deleteOne({ _id: id, userId: this.userId });
  }

  private toEntity(doc: any): Ingreso {
    return {
      id: doc._id.toString(),
      descripcion: doc.descripcion,
      monto: doc.monto,
      fecha: doc.fecha,
    };
  }
}
