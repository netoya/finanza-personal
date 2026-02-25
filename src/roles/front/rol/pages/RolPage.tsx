import { useState, useEffect, useCallback } from "react";
import PageHeader from "@/shared/components/PageHeader";
import Modal from "@/shared/components/Modal";
import RolForm from "../forms/RolForm";
import RolTable from "../tables/RolTable";
import { fetchRoles, crearRol, editarRol, eliminarRol } from "../apis/rol.api";
import { Rol } from "@/roles/back/rol/domain/rol";

export default function RolPage() {
  const [roles, setRoles] = useState<Rol[]>([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingRol, setEditingRol] = useState<Rol | null>(null);
  const [loading, setLoading] = useState(false);

  const loadRoles = useCallback(async () => {
    try {
      const data = await fetchRoles();
      setRoles(data);
    } catch (e) {
      console.error(e);
    }
  }, []);

  useEffect(() => {
    loadRoles();
  }, [loadRoles]);

  const handleCreate = async (data: { nombre: string }) => {
    setLoading(true);
    try {
      await crearRol(data);
      await loadRoles();
      setModalOpen(false);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = async (data: { nombre: string }) => {
    if (!editingRol) return;
    setLoading(true);
    try {
      await editarRol(editingRol.id, data);
      await loadRoles();
      setEditingRol(null);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await eliminarRol(id);
      await loadRoles();
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div>
      <PageHeader
        title="Roles (Plan de Cuenta)"
        subtitle="Organizá tus finanzas por categorías"
        icon="📋"
        action={
          <button
            onClick={() => setModalOpen(true)}
            className="px-6 py-2.5 bg-accent-primary hover:bg-accent-primary-hover text-white font-medium rounded-xl transition-all duration-200 flex items-center gap-2"
          >
            <span>+</span> Nuevo Rol
          </button>
        }
      />

      <RolTable data={roles} onDelete={handleDelete} onEdit={(rol) => setEditingRol(rol)} />

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title="Nuevo Rol">
        <RolForm onSubmit={handleCreate} loading={loading} />
      </Modal>

      <Modal isOpen={!!editingRol} onClose={() => setEditingRol(null)} title="Editar Rol">
        <RolForm onSubmit={handleEdit} loading={loading} defaultValues={editingRol ? { nombre: editingRol.nombre } : undefined} />
      </Modal>
    </div>
  );
}
