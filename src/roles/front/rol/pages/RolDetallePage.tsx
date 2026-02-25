import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/router";
import { useForm } from "react-hook-form";
import PageHeader from "@/shared/components/PageHeader";
import Modal from "@/shared/components/Modal";
import Card from "@/shared/components/Card";
import FormField from "@/shared/components/FormField";
import SelectField from "@/shared/components/SelectField";
import CategoriaForm from "../forms/CategoriaForm";
import CategoriaTable from "../tables/CategoriaTable";
import { fetchRol, agregarCategoria, editarCategoria, eliminarCategoria, transferir } from "../apis/rol.api";
import { Rol, Categoria } from "@/roles/back/rol/domain/rol";
import Link from "next/link";

export default function RolDetallePage() {
  const router = useRouter();
  const { id } = router.query;
  const [rol, setRol] = useState<Rol | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingCategoria, setEditingCategoria] = useState<Categoria | null>(null);
  const [transferModalOpen, setTransferModalOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [transferError, setTransferError] = useState("");

  const loadRol = useCallback(async () => {
    if (!id) return;
    try {
      const data = await fetchRol(id as string);
      setRol(data);
    } catch (e) {
      console.error(e);
    }
  }, [id]);

  useEffect(() => {
    loadRol();
  }, [loadRol]);

  const handleAddCategoria = async (data: { nombre: string; cuota: number }) => {
    if (!id) return;
    setLoading(true);
    try {
      await agregarCategoria(id as string, data);
      await loadRol();
      setModalOpen(false);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleEditCategoria = async (data: { nombre: string; cuota: number }) => {
    if (!id || !editingCategoria) return;
    setLoading(true);
    try {
      await editarCategoria(id as string, editingCategoria.id, data);
      await loadRol();
      setEditingCategoria(null);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteCategoria = async (categoriaId: string) => {
    if (!id) return;
    try {
      await eliminarCategoria(id as string, categoriaId);
      await loadRol();
    } catch (e) {
      console.error(e);
    }
  };

  const handleTransfer = async (data: { origenId: string; destinoId: string; monto: number }) => {
    if (!id) return;
    setLoading(true);
    setTransferError("");
    try {
      await transferir(id as string, data);
      await loadRol();
      setTransferModalOpen(false);
    } catch (e: any) {
      setTransferError(e.message);
    } finally {
      setLoading(false);
    }
  };

  if (!rol) {
    return (
      <div className="flex items-center justify-center h-64 text-text-muted">
        Cargando...
      </div>
    );
  }

  const totalCuota = rol.categorias.reduce((s, c) => s + c.cuota, 0);
  const totalGasto = rol.categorias.reduce((s, c) => s + c.gasto, 0);
  const totalReserva = rol.categorias.reduce((s, c) => s + c.reserva, 0);
  const totalDisponible = totalCuota - totalGasto;

  return (
    <div>
      <div className="mb-4">
        <Link href="/roles" className="text-accent-primary hover:text-accent-primary-hover text-sm transition-colors">
          ← Volver a Roles
        </Link>
      </div>

      <PageHeader
        title={rol.nombre}
        subtitle={`${rol.categorias.length} categorías configuradas`}
        icon="📋"
        action={
          <div className="flex gap-2">
            {rol.categorias.length >= 2 && (
              <button
                onClick={() => setTransferModalOpen(true)}
                className="px-6 py-2.5 bg-accent-info hover:bg-blue-400 text-white font-medium rounded-xl transition-all duration-200 flex items-center gap-2"
              >
                ↔ Transferir
              </button>
            )}
            <button
              onClick={() => setModalOpen(true)}
              className="px-6 py-2.5 bg-accent-success hover:bg-emerald-400 text-white font-medium rounded-xl transition-all duration-200 flex items-center gap-2"
            >
              <span>+</span> Nueva Categoría
            </button>
          </div>
        }
      />

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <Card>
          <p className="text-text-muted text-sm">Total Cuota</p>
          <p className="text-2xl font-bold text-accent-info mt-1">
            $ {totalCuota.toLocaleString("es-AR")}
          </p>
        </Card>
        <Card>
          <p className="text-text-muted text-sm">Total Gasto</p>
          <p className="text-2xl font-bold text-accent-danger mt-1">
            $ {totalGasto.toLocaleString("es-AR")}
          </p>
        </Card>
        <Card>
          <p className="text-text-muted text-sm">Disponible</p>
          <p className={`text-2xl font-bold mt-1 ${totalDisponible >= 0 ? "text-accent-success" : "text-accent-warning"}`}>
            $ {totalDisponible.toLocaleString("es-AR")}
          </p>
        </Card>
        <Card>
          <p className="text-text-muted text-sm">Total Reserva</p>
          <p className="text-2xl font-bold text-accent-success mt-1">
            $ {totalReserva.toLocaleString("es-AR")}
          </p>
        </Card>
      </div>

      <CategoriaTable
        data={rol.categorias}
        onDelete={handleDeleteCategoria}
        onEdit={(cat) => setEditingCategoria(cat)}
      />

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title="Nueva Categoría">
        <CategoriaForm onSubmit={handleAddCategoria} loading={loading} />
      </Modal>

      <Modal isOpen={!!editingCategoria} onClose={() => setEditingCategoria(null)} title="Editar Categoría">
        <CategoriaForm
          onSubmit={handleEditCategoria}
          loading={loading}
          defaultValues={editingCategoria ? { nombre: editingCategoria.nombre, cuota: editingCategoria.cuota } : undefined}
        />
      </Modal>

      <Modal isOpen={transferModalOpen} onClose={() => { setTransferModalOpen(false); setTransferError(""); }} title="Transferir entre Categorías">
        <TransferForm
          categorias={rol.categorias}
          onSubmit={handleTransfer}
          loading={loading}
          error={transferError}
        />
      </Modal>
    </div>
  );
}

function TransferForm({
  categorias,
  onSubmit,
  loading,
  error,
}: {
  categorias: Categoria[];
  onSubmit: (data: { origenId: string; destinoId: string; monto: number }) => void;
  loading?: boolean;
  error?: string;
}) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<{ origenId: string; destinoId: string; monto: number }>();

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <SelectField
        label="Desde (Origen)"
        placeholder="Seleccioná categoría"
        options={categorias.map((c) => ({
          value: c.id,
          label: `${c.nombre} (cuota: $${c.cuota.toLocaleString("es-AR")})`,
        }))}
        error={errors.origenId?.message}
        {...register("origenId", { required: "Origen requerido" })}
      />

      <SelectField
        label="Hacia (Destino)"
        placeholder="Seleccioná categoría"
        options={categorias.map((c) => ({
          value: c.id,
          label: `${c.nombre} (cuota: $${c.cuota.toLocaleString("es-AR")})`,
        }))}
        error={errors.destinoId?.message}
        {...register("destinoId", { required: "Destino requerido" })}
      />

      <FormField
        label="Monto"
        type="number"
        placeholder="0"
        error={errors.monto?.message}
        {...register("monto", {
          required: "Monto requerido",
          valueAsNumber: true,
          min: { value: 1, message: "Debe ser mayor a 0" },
        })}
      />

      {error && (
        <div className="p-3 bg-accent-danger/20 border border-accent-danger/30 rounded-xl text-accent-danger text-sm">
          {error}
        </div>
      )}

      <button
        type="submit"
        disabled={loading}
        className="w-full py-2.5 bg-accent-info hover:bg-blue-400 text-white font-medium rounded-xl transition-all duration-200 disabled:opacity-50"
      >
        {loading ? "Transfiriendo..." : "Transferir"}
      </button>
    </form>
  );
}
