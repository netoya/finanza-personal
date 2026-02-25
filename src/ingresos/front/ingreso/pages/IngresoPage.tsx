import { useState, useEffect, useCallback } from "react";
import PageHeader from "@/shared/components/PageHeader";
import Modal from "@/shared/components/Modal";
import Card from "@/shared/components/Card";
import IngresoForm from "../forms/IngresoForm";
import IngresoTable from "../tables/IngresoTable";
import { fetchIngresos, crearIngreso, editarIngreso, eliminarIngreso } from "../apis/ingreso.api";
import { Ingreso } from "@/ingresos/back/ingreso/domain/ingreso";

export default function IngresoPage() {
  const [ingresos, setIngresos] = useState<Ingreso[]>([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingIngreso, setEditingIngreso] = useState<Ingreso | null>(null);
  const [loading, setLoading] = useState(false);

  const loadIngresos = useCallback(async () => {
    try {
      const data = await fetchIngresos();
      setIngresos(data);
    } catch (e) {
      console.error(e);
    }
  }, []);

  useEffect(() => {
    loadIngresos();
  }, [loadIngresos]);

  const handleCreate = async (data: { descripcion: string; monto: number; fecha: string }) => {
    setLoading(true);
    try {
      await crearIngreso(data);
      await loadIngresos();
      setModalOpen(false);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = async (data: { descripcion: string; monto: number; fecha: string }) => {
    if (!editingIngreso) return;
    setLoading(true);
    try {
      await editarIngreso(editingIngreso.id, data);
      await loadIngresos();
      setEditingIngreso(null);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await eliminarIngreso(id);
      await loadIngresos();
    } catch (e) {
      console.error(e);
    }
  };

  const totalIngresos = ingresos.reduce((sum, i) => sum + i.monto, 0);

  return (
    <div>
      <PageHeader
        title="Ingresos"
        subtitle="Registrá y gestioná tus ingresos personales"
        icon="💰"
        action={
          <button
            onClick={() => setModalOpen(true)}
            className="px-6 py-2.5 bg-accent-primary hover:bg-accent-primary-hover text-white font-medium rounded-xl transition-all duration-200 flex items-center gap-2"
          >
            <span>+</span> Nuevo Ingreso
          </button>
        }
      />

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <Card>
          <p className="text-text-muted text-sm">Total Ingresos</p>
          <p className="text-2xl font-bold text-accent-success mt-1">
            $ {totalIngresos.toLocaleString("es-AR")}
          </p>
        </Card>
        <Card>
          <p className="text-text-muted text-sm">Cantidad</p>
          <p className="text-2xl font-bold text-text-primary mt-1">{ingresos.length}</p>
        </Card>
        <Card>
          <p className="text-text-muted text-sm">Promedio</p>
          <p className="text-2xl font-bold text-accent-info mt-1">
            $ {ingresos.length > 0 ? Math.round(totalIngresos / ingresos.length).toLocaleString("es-AR") : 0}
          </p>
        </Card>
      </div>

      <IngresoTable data={ingresos} onDelete={handleDelete} onEdit={(ingreso) => setEditingIngreso(ingreso)} />

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title="Nuevo Ingreso">
        <IngresoForm onSubmit={handleCreate} loading={loading} />
      </Modal>

      <Modal isOpen={!!editingIngreso} onClose={() => setEditingIngreso(null)} title="Editar Ingreso">
        <IngresoForm
          onSubmit={handleEdit}
          loading={loading}
          defaultValues={editingIngreso || undefined}
        />
      </Modal>
    </div>
  );
}
