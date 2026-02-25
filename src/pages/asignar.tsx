import { useState, useEffect } from "react";
import PageHeader from "@/shared/components/PageHeader";
import Card from "@/shared/components/Card";
import SelectField from "@/shared/components/SelectField";
import { fetchMovimientos, asignarMovimiento } from "@/movimientos/front/movimiento/apis/movimiento.api";
import { fetchRoles } from "@/roles/front/rol/apis/rol.api";
import { Movimiento } from "@/movimientos/back/movimiento/domain/movimiento";
import { Rol, Categoria } from "@/roles/back/rol/domain/rol";

export default function AsignarPage() {
  const [movimientos, setMovimientos] = useState<Movimiento[]>([]);
  const [roles, setRoles] = useState<Rol[]>([]);
  const [loading, setLoading] = useState(true);
  const [asignando, setAsignando] = useState<string | null>(null);
  const [selections, setSelections] = useState<Record<string, { rolId: string; categoriaId: string }>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [successCount, setSuccessCount] = useState(0);

  const load = async () => {
    setLoading(true);
    try {
      const [movData, rolesData] = await Promise.all([fetchMovimientos(), fetchRoles()]);
      setMovimientos(movData.movimientos.filter((m) => !m.rolId));
      setRoles(rolesData);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const handleRolChange = (movId: string, rolId: string) => {
    setSelections((prev) => ({
      ...prev,
      [movId]: { rolId, categoriaId: "" },
    }));
    setErrors((prev) => ({ ...prev, [movId]: "" }));
  };

  const handleCategoriaChange = (movId: string, categoriaId: string) => {
    setSelections((prev) => ({
      ...prev,
      [movId]: { ...prev[movId], categoriaId },
    }));
  };

  const getCategorias = (rolId: string): Categoria[] => {
    const rol = roles.find((r) => r.id === rolId);
    return rol?.categorias || [];
  };

  const handleAsignar = async (movId: string) => {
    const sel = selections[movId];
    if (!sel?.rolId || !sel?.categoriaId) {
      setErrors((prev) => ({ ...prev, [movId]: "Seleccioná rol y categoría" }));
      return;
    }

    setAsignando(movId);
    try {
      await asignarMovimiento(movId, { rolId: sel.rolId, categoriaId: sel.categoriaId });
      setMovimientos((prev) => prev.filter((m) => m.id !== movId));
      setSuccessCount((c) => c + 1);
    } catch (error: any) {
      setErrors((prev) => ({ ...prev, [movId]: error.message }));
    } finally {
      setAsignando(null);
    }
  };

  const handleOmitir = (movId: string) => {
    setMovimientos((prev) => prev.filter((m) => m.id !== movId));
  };

  if (loading) {
    return (
      <div>
        <PageHeader title="Asignar Gastos" subtitle="Cargando..." icon="📥" />
      </div>
    );
  }

  return (
    <div>
      <PageHeader
        title="Asignar Gastos"
        subtitle={`${movimientos.length} gasto${movimientos.length !== 1 ? "s" : ""} pendiente${movimientos.length !== 1 ? "s" : ""} de clasificar`}
        icon="📥"
      />

      {successCount > 0 && (
        <div className="mb-4 p-3 bg-accent-success/15 border border-accent-success/30 rounded-xl text-accent-success text-sm">
          ✅ {successCount} gasto{successCount > 1 ? "s" : ""} asignado{successCount > 1 ? "s" : ""} correctamente
        </div>
      )}

      {movimientos.length === 0 ? (
        <Card>
          <div className="text-center py-8">
            <span className="text-4xl mb-4 block">🎉</span>
            <p className="text-text-primary font-semibold text-lg">¡Todo clasificado!</p>
            <p className="text-text-muted mt-2">No hay gastos pendientes de asignar.</p>
          </div>
        </Card>
      ) : (
        <div className="space-y-4">
          {movimientos.map((mov) => {
            const sel = selections[mov.id] || { rolId: "", categoriaId: "" };
            const categorias = sel.rolId ? getCategorias(sel.rolId) : [];
            const error = errors[mov.id];
            const isLoading = asignando === mov.id;

            return (
              <Card key={mov.id}>
                <div className="flex flex-col md:flex-row md:items-center gap-4">
                  {/* Info del gasto */}
                  <div className="flex-shrink-0 min-w-0 md:w-1/4">
                    <p className="text-text-primary font-medium truncate">{mov.descripcion}</p>
                    <div className="flex items-center gap-3 mt-1">
                      <span className="text-accent-danger font-bold">
                        $ {mov.monto.toLocaleString("es-AR")}
                      </span>
                      <span className="text-text-muted text-xs">
                        {new Date(mov.fecha + "T12:00:00").toLocaleDateString("es-AR")}
                      </span>
                    </div>
                  </div>

                  {/* Selectores */}
                  <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-3">
                    <SelectField
                      label=""
                      placeholder="Seleccioná un rol"
                      options={roles.map((r) => ({ value: r.id, label: r.nombre }))}
                      value={sel.rolId}
                      onChange={(e) => handleRolChange(mov.id, e.target.value)}
                    />
                    {sel.rolId && (
                      <SelectField
                        label=""
                        placeholder="Seleccioná categoría"
                        options={categorias.map((c) => ({
                          value: c.id,
                          label: `${c.nombre} ($${(c.cuota - c.gasto).toLocaleString("es-AR")} disp.)`,
                        }))}
                        value={sel.categoriaId}
                        onChange={(e) => handleCategoriaChange(mov.id, e.target.value)}
                      />
                    )}
                  </div>

                  {/* Acciones */}
                  <div className="flex gap-2 flex-shrink-0">
                    <button
                      onClick={() => handleAsignar(mov.id)}
                      disabled={isLoading}
                      className="px-4 py-2 bg-accent-primary hover:bg-accent-primary-hover text-white text-sm font-medium rounded-xl transition-all disabled:opacity-50"
                    >
                      {isLoading ? "..." : "Asignar"}
                    </button>
                    <button
                      onClick={() => handleOmitir(mov.id)}
                      className="px-4 py-2 bg-bg-card border border-border-default text-text-muted hover:text-text-primary text-sm rounded-xl transition-all"
                    >
                      Omitir
                    </button>
                  </div>
                </div>

                {error && (
                  <div className="mt-2 p-2 bg-accent-danger/15 border border-accent-danger/30 rounded-lg text-accent-danger text-xs">
                    {error}
                  </div>
                )}
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
