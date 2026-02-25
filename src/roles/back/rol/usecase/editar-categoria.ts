import { RolRepository } from "../domain/rol";

export class EditarCategoriaUseCase {
  constructor(private repo: RolRepository) {}

  async execute(rolId: string, categoriaId: string, data: { nombre?: string; cuota?: number }): Promise<void> {
    const rol = await this.repo.getById(rolId);
    if (!rol) throw new Error("Rol no encontrado");
    const cat = rol.categorias.find((c) => c.id === categoriaId);
    if (!cat) throw new Error("Categoría no encontrada");
    if (data.nombre !== undefined) cat.nombre = data.nombre;
    if (data.cuota !== undefined) cat.cuota = data.cuota;
    await this.repo.update(rol);
  }
}
