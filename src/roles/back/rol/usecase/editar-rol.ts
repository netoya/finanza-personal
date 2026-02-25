import { RolRepository } from "../domain/rol";

export class EditarRolUseCase {
  constructor(private repo: RolRepository) {}

  async execute(id: string, data: { nombre: string }): Promise<void> {
    const rol = await this.repo.getById(id);
    if (!rol) throw new Error("Rol no encontrado");
    rol.nombre = data.nombre;
    await this.repo.update(rol);
  }
}
