import { Cierre, CierreRepository } from "../domain/cierre";

export class ListarCierresUseCase {
  constructor(private repo: CierreRepository) {}

  async execute(): Promise<Cierre[]> {
    return this.repo.getAll();
  }
}
