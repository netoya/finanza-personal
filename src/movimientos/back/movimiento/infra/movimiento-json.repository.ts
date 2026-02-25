import { connectDB } from "@/shared/infra/mongodb";
import { MovimientoModel, AsientoModel } from "./movimiento.model";
import { Movimiento, MovimientoRepository, Asiento, AsientoRepository } from "../domain/movimiento";

export class MovimientoJsonRepository implements MovimientoRepository {
  constructor(private userId: string) {}

  private async connect() { await connectDB(); }

  async getAll(): Promise<Movimiento[]> {
    await this.connect();
    const docs = await MovimientoModel.find({ userId: this.userId }).lean();
    return docs.map(this.toEntity);
  }

  async getById(id: string): Promise<Movimiento | null> {
    await this.connect();
    const doc = await MovimientoModel.findOne({ _id: id, userId: this.userId }).lean();
    return doc ? this.toEntity(doc) : null;
  }

  async save(movimiento: Movimiento): Promise<void> {
    await this.connect();
    const created = await MovimientoModel.create({
      userId: this.userId,
      fecha: movimiento.fecha,
      rolId: movimiento.rolId,
      rolNombre: movimiento.rolNombre,
      categoriaId: movimiento.categoriaId,
      categoriaNombre: movimiento.categoriaNombre,
      tipo: movimiento.tipo,
      monto: movimiento.monto,
      descripcion: movimiento.descripcion,
    });
    movimiento.id = created._id.toString();
  }

  async update(movimiento: Movimiento): Promise<void> {
    await this.connect();
    await MovimientoModel.findOneAndUpdate(
      { _id: movimiento.id, userId: this.userId },
      {
        rolId: movimiento.rolId,
        rolNombre: movimiento.rolNombre,
        categoriaId: movimiento.categoriaId,
        categoriaNombre: movimiento.categoriaNombre,
      }
    );
  }

  async delete(id: string): Promise<void> {
    await this.connect();
    await MovimientoModel.deleteOne({ _id: id, userId: this.userId });
  }

  private toEntity(doc: any): Movimiento {
    return {
      id: doc._id.toString(),
      fecha: doc.fecha,
      rolId: doc.rolId || null,
      rolNombre: doc.rolNombre || null,
      categoriaId: doc.categoriaId || null,
      categoriaNombre: doc.categoriaNombre || null,
      tipo: doc.tipo,
      monto: doc.monto,
      descripcion: doc.descripcion,
    };
  }
}

export class AsientoJsonRepository implements AsientoRepository {
  constructor(private userId: string) {}

  private async connect() { await connectDB(); }

  async getAll(): Promise<Asiento[]> {
    await this.connect();
    const docs = await AsientoModel.find({ userId: this.userId }).lean();
    return docs.map(this.toEntity);
  }

  async saveMany(asientos: Asiento[]): Promise<void> {
    await this.connect();
    if (asientos.length === 0) return;
    const docs = await AsientoModel.insertMany(
      asientos.map((a) => ({
        userId: this.userId,
        fecha: a.fecha,
        movimientoId: a.movimientoId,
        cuenta: a.cuenta,
        debe: a.debe,
        haber: a.haber,
        descripcion: a.descripcion,
      }))
    );
    docs.forEach((doc, i) => {
      asientos[i].id = doc._id.toString();
    });
  }

  async deleteByMovimientoId(movimientoId: string): Promise<void> {
    await this.connect();
    await AsientoModel.deleteMany({ movimientoId, userId: this.userId });
  }

  private toEntity(doc: any): Asiento {
    return {
      id: doc._id.toString(),
      fecha: doc.fecha,
      movimientoId: doc.movimientoId,
      cuenta: doc.cuenta,
      debe: doc.debe,
      haber: doc.haber,
      descripcion: doc.descripcion,
    };
  }
}
