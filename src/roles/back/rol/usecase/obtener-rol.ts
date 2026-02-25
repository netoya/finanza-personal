import { Rol, RolRepository } from "../domain/rol";

export class ObtenerRolUseCase {
  constructor(private repo: RolRepository) {}

  async execute(id: string): Promise<Rol | null> {
    return this.repo.getById(id);
  }
}
