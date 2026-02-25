import { RolRepository } from "../domain/rol";

export class EliminarCategoriaUseCase {
  constructor(private repo: RolRepository) {}

  async execute(rolId: string, categoriaId: string): Promise<void> {
    const rol = await this.repo.getById(rolId);
    if (!rol) throw new Error("Rol no encontrado");
    rol.categorias = rol.categorias.filter((c) => c.id !== categoriaId);
    await this.repo.update(rol);
  }
}
