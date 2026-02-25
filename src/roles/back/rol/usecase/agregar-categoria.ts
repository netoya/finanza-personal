import { Categoria, RolRepository } from "../domain/rol";

export class AgregarCategoriaUseCase {
  constructor(private repo: RolRepository) {}

  async execute(rolId: string, categoria: Categoria): Promise<void> {
    const rol = await this.repo.getById(rolId);
    if (!rol) throw new Error("Rol no encontrado");
    rol.categorias.push(categoria);
    await this.repo.update(rol);
  }
}
