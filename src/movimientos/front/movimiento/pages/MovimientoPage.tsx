import { useState, useEffect, useCallback } from "react";
import PageHeader from "@/shared/components/PageHeader";
import Modal from "@/shared/components/Modal";
import GastoForm from "../forms/GastoForm";
import MovimientoTable from "../tables/MovimientoTable";
import AsientoTable from "../tables/AsientoTable";
import { fetchMovimientos, registrarGasto, eliminarMovimiento } from "../apis/movimiento.api";
import { Movimiento, Asiento } from "@/movimientos/back/movimiento/domain/movimiento";

export default function MovimientoPage() {
  const [movimientos, setMovimientos] = useState<Movimiento[]>([]);
  const [asientos, setAsientos] = useState<Asiento[]>([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showAsientos, setShowAsientos] = useState(false);

  const loadMovimientos = useCallback(async () => {
    try {
      const data = await fetchMovimientos();
      setMovimientos(data.movimientos);
      setAsientos(data.asientos);
    } catch (e) {
      console.error(e);
    }
  }, []);

  useEffect(() => {
    loadMovimientos();
  }, [loadMovimientos]);

  const handleRegistrarGasto = async (data: {
    rolId: string;
    categoriaId: string;
    monto: number;
    descripcion: string;
  }) => {
    setLoading(true);
    setError("");
    try {
      await registrarGasto(data);
      await loadMovimientos();
      setModalOpen(false);
    } catch (e: any) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await eliminarMovimiento(id);
      await loadMovimientos();
    } catch (e: any) {
      console.error(e.message);
    }
  };

  const totalGastos = movimientos.reduce((sum, m) => sum + m.monto, 0);

  return (
    <div>
      <PageHeader
        title="Movimientos"
        subtitle="Registrá gastos y visualizá los asientos contables"
        icon="📝"
        action={
          <button
            onClick={() => setModalOpen(true)}
            className="px-6 py-2.5 bg-accent-primary hover:bg-accent-primary-hover text-white font-medium rounded-xl transition-all duration-200 flex items-center gap-2"
          >
            <span>+</span> Registrar Gasto
          </button>
        }
      />

      <div className="mb-6 flex items-center gap-4">
        <div className="bg-bg-card backdrop-blur-md rounded-2xl border border-border-default px-6 py-4">
          <p className="text-text-muted text-sm">Total Gastado</p>
          <p className="text-2xl font-bold text-accent-danger mt-1">
            $ {totalGastos.toLocaleString("es-AR")}
          </p>
        </div>
        <div className="bg-bg-card backdrop-blur-md rounded-2xl border border-border-default px-6 py-4">
          <p className="text-text-muted text-sm">Movimientos</p>
          <p className="text-2xl font-bold text-text-primary mt-1">{movimientos.length}</p>
        </div>
      </div>

      {/* Toggle between movimientos and asientos views */}
      <div className="flex gap-2 mb-6">
        <button
          onClick={() => setShowAsientos(false)}
          className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
            !showAsientos
              ? "bg-accent-primary text-white"
              : "bg-bg-card text-text-secondary hover:text-text-primary"
          }`}
        >
          Movimientos ({movimientos.length})
        </button>
        <button
          onClick={() => setShowAsientos(true)}
          className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
            showAsientos
              ? "bg-accent-primary text-white"
              : "bg-bg-card text-text-secondary hover:text-text-primary"
          }`}
        >
          Asientos Contables ({asientos.length})
        </button>
      </div>

      {showAsientos ? (
        <AsientoTable data={asientos} />
      ) : (
        <MovimientoTable data={movimientos} onDelete={handleDelete} />
      )}

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title="Registrar Gasto">
        <GastoForm onSubmit={handleRegistrarGasto} loading={loading} error={error} />
      </Modal>
    </div>
  );
}
