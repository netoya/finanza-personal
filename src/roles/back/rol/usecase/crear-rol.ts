import { Rol, RolRepository } from "../domain/rol";

export class CrearRolUseCase {
  constructor(private repo: RolRepository) {}

  async execute(rol: Rol): Promise<void> {
    await this.repo.save(rol);
  }
}
