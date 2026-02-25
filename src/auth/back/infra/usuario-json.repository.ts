import { connectDB } from "@/shared/infra/mongodb";
import { UsuarioModel } from "./usuario.model";
import { Usuario, UsuarioRepository } from "../domain/usuario";

export class UsuarioJsonRepository implements UsuarioRepository {
  private async connect() { await connectDB(); }

  async getAll(): Promise<Usuario[]> {
    await this.connect();
    const docs = await UsuarioModel.find().lean();
    return docs.map(this.toEntity);
  }

  async getByEmail(email: string): Promise<Usuario | null> {
    await this.connect();
    const doc = await UsuarioModel.findOne({ email: email.toLowerCase() }).lean();
    return doc ? this.toEntity(doc) : null;
  }

  async getById(id: string): Promise<Usuario | null> {
    await this.connect();
    const doc = await UsuarioModel.findById(id).lean();
    return doc ? this.toEntity(doc) : null;
  }

  async save(usuario: Usuario): Promise<void> {
    await this.connect();
    const created = await UsuarioModel.create({
      nombre: usuario.nombre,
      email: usuario.email,
      passwordHash: usuario.passwordHash,
      createdAt: usuario.createdAt,
    });
    usuario.id = created._id.toString();
  }

  private toEntity(doc: any): Usuario {
    return {
      id: doc._id.toString(),
      nombre: doc.nombre,
      email: doc.email,
      passwordHash: doc.passwordHash,
      createdAt: doc.createdAt,
    };
  }
}
