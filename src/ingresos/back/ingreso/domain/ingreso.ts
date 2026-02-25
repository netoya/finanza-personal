export interface Ingreso {
  id: string;
  descripcion: string;
  monto: number;
  fecha: string;
}

export interface IngresoRepository {
  getAll(): Promise<Ingreso[]>;
  getById(id: string): Promise<Ingreso | null>;
  save(ingreso: Ingreso): Promise<void>;
  update(ingreso: Ingreso): Promise<void>;
  delete(id: string): Promise<void>;
}
