import { useState, useEffect, useCallback } from "react";
import PageHeader from "@/shared/components/PageHeader";
import Card from "@/shared/components/Card";
import { fetchCierres, ejecutarCierre } from "../apis/cierre.api";
import { Cierre } from "@/cierre/back/cierre/domain/cierre";

export default function CierrePage() {
  const [cierres, setCierres] = useState<Cierre[]>([]);
  const [loading, setLoading] = useState(false);
  const [lastCierre, setLastCierre] = useState<Cierre | null>(null);

  const loadCierres = useCallback(async () => {
    try {
      const data = await fetchCierres();
      setCierres(data);
    } catch (e) {
      console.error(e);
    }
  }, []);

  useEffect(() => {
    loadCierres();
  }, [loadCierres]);

  const handleEjecutarCierre = async () => {
    if (!confirm("¿Estás seguro de ejecutar el cierre mensual? Esta acción consolidará las reservas y reiniciará los gastos.")) return;
    setLoading(true);
    try {
      const cierre = await ejecutarCierre();
      setLastCierre(cierre);
      await loadCierres();
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <PageHeader
        title="Cierre Mensual"
        subtitle="Consolidá sobrantes en reservas y reiniciá el período"
        icon="🔒"
        action={
          <button
            onClick={handleEjecutarCierre}
            disabled={loading}
            className="px-6 py-2.5 bg-accent-warning hover:bg-amber-400 text-black font-medium rounded-xl transition-all duration-200 flex items-center gap-2 disabled:opacity-50"
          >
            {loading ? "Ejecutando..." : "🔒 Ejecutar Cierre"}
          </button>
        }
      />

      {/* Resultado del último cierre */}
      {lastCierre && (
        <div className="mb-8">
          <h3 className="text-lg font-semibold text-text-primary mb-4">
            ✅ Cierre ejecutado: {lastCierre.periodo}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
            <Card>
              <p className="text-text-muted text-sm">Total Cuota</p>
              <p className="text-xl font-bold text-accent-info mt-1">
                $ {lastCierre.totalCuota.toLocaleString("es-AR")}
              </p>
            </Card>
            <Card>
              <p className="text-text-muted text-sm">Total Gasto</p>
              <p className="text-xl font-bold text-accent-danger mt-1">
                $ {lastCierre.totalGasto.toLocaleString("es-AR")}
              </p>
            </Card>
            <Card>
              <p className="text-text-muted text-sm">Sobrante</p>
              <p className="text-xl font-bold text-accent-success mt-1">
                $ {lastCierre.totalSobrante.toLocaleString("es-AR")}
              </p>
            </Card>
            <Card>
              <p className="text-text-muted text-sm">Reserva Acumulada</p>
              <p className="text-xl font-bold text-accent-success mt-1">
                $ {lastCierre.totalReserva.toLocaleString("es-AR")}
              </p>
            </Card>
          </div>

          {/* Detalle por categoría */}
          <div className="bg-bg-card backdrop-blur-md rounded-2xl border border-border-default overflow-hidden">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border-default">
                  <th className="px-6 py-3 text-left text-xs font-semibold text-text-muted uppercase">Rol</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-text-muted uppercase">Categoría</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-text-muted uppercase">Cuota</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-text-muted uppercase">Gasto</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-text-muted uppercase">Sobrante</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-text-muted uppercase">Reserva</th>
                </tr>
              </thead>
              <tbody>
                {lastCierre.resultados.map((r, i) => (
                  <tr key={i} className="border-b border-border-default/50">
                    <td className="px-6 py-3 text-sm text-accent-info">{r.rolNombre}</td>
                    <td className="px-6 py-3 text-sm text-text-primary">{r.categoriaNombre}</td>
                    <td className="px-6 py-3 text-sm text-text-secondary">$ {r.cuota.toLocaleString("es-AR")}</td>
                    <td className="px-6 py-3 text-sm text-accent-danger">$ {r.gasto.toLocaleString("es-AR")}</td>
                    <td className="px-6 py-3 text-sm text-accent-success font-semibold">$ {r.sobrante.toLocaleString("es-AR")}</td>
                    <td className="px-6 py-3 text-sm text-accent-success">$ {r.reserva.toLocaleString("es-AR")}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Historial de cierres */}
      <h3 className="text-lg font-semibold text-text-primary mb-4">
        Historial de Cierres
      </h3>
      {cierres.length === 0 ? (
        <Card>
          <p className="text-text-muted text-center py-4">No hay cierres anteriores</p>
        </Card>
      ) : (
        <div className="space-y-4">
          {cierres.map((cierre) => (
            <Card key={cierre.id}>
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-semibold text-text-primary capitalize">{cierre.periodo}</h4>
                  <p className="text-text-muted text-sm">{new Date(cierre.fecha + "T12:00:00").toLocaleDateString("es-AR")}</p>
                </div>
                <div className="flex gap-6 text-sm">
                  <div className="text-center">
                    <p className="text-text-muted">Cuota</p>
                    <p className="font-semibold text-accent-info">$ {cierre.totalCuota.toLocaleString("es-AR")}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-text-muted">Gasto</p>
                    <p className="font-semibold text-accent-danger">$ {cierre.totalGasto.toLocaleString("es-AR")}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-text-muted">Sobrante</p>
                    <p className="font-semibold text-accent-success">$ {cierre.totalSobrante.toLocaleString("es-AR")}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-text-muted">Reserva</p>
                    <p className="font-semibold text-accent-success">$ {cierre.totalReserva.toLocaleString("es-AR")}</p>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
