export interface Categoria {
  id: string;
  nombre: string;
  cuota: number;
  gasto: number;
  reserva: number;
}

export interface Rol {
  id: string;
  nombre: string;
  categorias: Categoria[];
}

export interface RolRepository {
  getAll(): Promise<Rol[]>;
  getById(id: string): Promise<Rol | null>;
  save(rol: Rol): Promise<void>;
  update(rol: Rol): Promise<void>;
  delete(id: string): Promise<void>;
}
