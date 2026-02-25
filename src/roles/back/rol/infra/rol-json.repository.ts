import { connectDB } from "@/shared/infra/mongodb";
import { RolModel } from "./rol.model";
import { Rol, RolRepository } from "../domain/rol";

export class RolJsonRepository implements RolRepository {
  constructor(private userId: string) {}

  private async connect() { await connectDB(); }

  async getAll(): Promise<Rol[]> {
    await this.connect();
    const docs = await RolModel.find({ userId: this.userId }).lean();
    return docs.map(this.toEntity);
  }

  async getById(id: string): Promise<Rol | null> {
    await this.connect();
    const doc = await RolModel.findOne({ _id: id, userId: this.userId }).lean();
    return doc ? this.toEntity(doc) : null;
  }

  async save(rol: Rol): Promise<void> {
    await this.connect();
    const created = await RolModel.create({
      userId: this.userId,
      nombre: rol.nombre,
      categorias: rol.categorias.map((c) => ({
        nombre: c.nombre,
        cuota: c.cuota,
        gasto: c.gasto,
        reserva: c.reserva,
      })),
    });
    rol.id = created._id.toString();
  }

  async update(rol: Rol): Promise<void> {
    await this.connect();
    await RolModel.findOneAndUpdate(
      { _id: rol.id, userId: this.userId },
      {
        nombre: rol.nombre,
        categorias: rol.categorias.map((c) => ({
          _id: c.id,
          nombre: c.nombre,
          cuota: c.cuota,
          gasto: c.gasto,
          reserva: c.reserva,
        })),
      }
    );
  }

  async delete(id: string): Promise<void> {
    await this.connect();
    await RolModel.deleteOne({ _id: id, userId: this.userId });
  }

  private toEntity(doc: any): Rol {
    return {
      id: doc._id.toString(),
      nombre: doc.nombre,
      categorias: (doc.categorias || []).map((c: any) => ({
        id: c._id.toString(),
        nombre: c.nombre,
        cuota: c.cuota,
        gasto: c.gasto,
        reserva: c.reserva,
      })),
    };
  }
}
