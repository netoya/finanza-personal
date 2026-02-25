import { RolRepository } from "../domain/rol";

export class EliminarRolUseCase {
  constructor(private repo: RolRepository) {}

  async execute(id: string): Promise<void> {
    await this.repo.delete(id);
  }
}
