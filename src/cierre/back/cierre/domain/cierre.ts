export interface CierreResultado {
  rolId: string;
  rolNombre: string;
  categoriaId: string;
  categoriaNombre: string;
  cuota: number;
  gasto: number;
  reserva: number;
  sobrante: number;
}

export interface Cierre {
  id: string;
  fecha: string;
  periodo: string;
  resultados: CierreResultado[];
  totalCuota: number;
  totalGasto: number;
  totalReserva: number;
  totalSobrante: number;
}

export interface CierreRepository {
  getAll(): Promise<Cierre[]>;
  save(cierre: Cierre): Promise<void>;
}
