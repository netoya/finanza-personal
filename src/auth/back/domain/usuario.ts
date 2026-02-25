export interface Usuario {
  id: string;
  nombre: string;
  email: string;
  passwordHash: string;
  createdAt: string;
}

export interface UsuarioRepository {
  getAll(): Promise<Usuario[]>;
  getByEmail(email: string): Promise<Usuario | null>;
  getById(id: string): Promise<Usuario | null>;
  save(usuario: Usuario): Promise<void>;
}
