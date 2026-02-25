export interface Movimiento {
  id: string;
  fecha: string;
  rolId: string | null;
  rolNombre: string | null;
  categoriaId: string | null;
  categoriaNombre: string | null;
  tipo: "gasto";
  monto: number;
  descripcion: string;
}

export interface Asiento {
  id: string;
  fecha: string;
  movimientoId: string;
  cuenta: string;
  debe: number;
  haber: number;
  descripcion: string;
}

export interface MovimientoRepository {
  getAll(): Promise<Movimiento[]>;
  getById(id: string): Promise<Movimiento | null>;
  save(movimiento: Movimiento): Promise<void>;
  update(movimiento: Movimiento): Promise<void>;
  delete(id: string): Promise<void>;
}

export interface AsientoRepository {
  getAll(): Promise<Asiento[]>;
  saveMany(asientos: Asiento[]): Promise<void>;
  deleteByMovimientoId(movimientoId: string): Promise<void>;
}
