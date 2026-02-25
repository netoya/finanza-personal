import { Rol, RolRepository } from "../domain/rol";

export class ListarRolesUseCase {
  constructor(private repo: RolRepository) {}

  async execute(): Promise<Rol[]> {
    return this.repo.getAll();
  }
}
