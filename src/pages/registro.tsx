import { useState } from "react";
import { useAuth } from "@/auth/front/AuthContext";
import Link from "next/link";

export default function RegistroPage() {
  const { registro, error } = useAuth();
  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await registro(nombre, email, password);
    } catch {
      // error is set in context
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-bg-primary flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-accent-primary">💎 Contabilidad</h1>
          <p className="text-text-muted mt-2">Creá tu cuenta personal</p>
        </div>

        <div className="bg-bg-card backdrop-blur-md rounded-2xl border border-border-default p-8">
          <h2 className="text-xl font-semibold text-text-primary mb-6">Registro</h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-text-secondary mb-1">Nombre</label>
              <input
                type="text"
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
                className="w-full px-4 py-3 bg-bg-primary border border-border-default rounded-xl text-text-primary focus:outline-none focus:border-accent-primary"
                placeholder="Tu nombre"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-text-secondary mb-1">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 bg-bg-primary border border-border-default rounded-xl text-text-primary focus:outline-none focus:border-accent-primary"
                placeholder="tu@email.com"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-text-secondary mb-1">Contraseña</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 bg-bg-primary border border-border-default rounded-xl text-text-primary focus:outline-none focus:border-accent-primary"
                placeholder="Mínimo 4 caracteres"
                minLength={4}
                required
              />
            </div>

            {error && (
              <div className="p-3 bg-accent-danger/20 border border-accent-danger/30 rounded-xl text-accent-danger text-sm">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-accent-success hover:bg-emerald-400 text-white font-medium rounded-xl transition-all duration-200 disabled:opacity-50"
            >
              {loading ? "Creando cuenta..." : "Crear cuenta"}
            </button>
          </form>

          <p className="text-center text-text-muted text-sm mt-6">
            ¿Ya tenés cuenta?{" "}
            <Link href="/login" className="text-accent-primary hover:text-accent-primary-hover transition-colors">
              Iniciar sesión
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
