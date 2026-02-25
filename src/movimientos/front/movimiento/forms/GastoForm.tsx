import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import FormField from "@/shared/components/FormField";
import SelectField from "@/shared/components/SelectField";
import { fetchRoles } from "@/roles/front/rol/apis/rol.api";
import { Rol, Categoria } from "@/roles/back/rol/domain/rol";

interface GastoFormData {
  rolId: string;
  categoriaId: string;
  monto: number;
  descripcion: string;
}

interface GastoFormProps {
  onSubmit: (data: GastoFormData) => void;
  loading?: boolean;
  error?: string;
}

export default function GastoForm({ onSubmit, loading, error }: GastoFormProps) {
  const [roles, setRoles] = useState<Rol[]>([]);
  const [categorias, setCategorias] = useState<Categoria[]>([]);

  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors },
  } = useForm<GastoFormData>();

  const selectedRolId = watch("rolId");

  useEffect(() => {
    fetchRoles().then(setRoles).catch(console.error);
  }, []);

  useEffect(() => {
    if (selectedRolId) {
      const rol = roles.find((r) => r.id === selectedRolId);
      setCategorias(rol?.categorias || []);
    } else {
      setCategorias([]);
    }
  }, [selectedRolId, roles]);

  const handleFormSubmit = (data: GastoFormData) => {
    onSubmit(data);
    reset();
  };

  const selectedCategoria = categorias.find((c) => c.id === watch("categoriaId"));
  const disponible = selectedCategoria ? selectedCategoria.cuota - selectedCategoria.gasto : 0;
  const reserva = selectedCategoria ? selectedCategoria.reserva : 0;
  const totalDisponible = disponible + reserva;

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-4">
      <SelectField
        label="Rol"
        placeholder="Seleccioná un rol"
        options={roles.map((r) => ({ value: r.id, label: r.nombre }))}
        error={errors.rolId?.message}
        {...register("rolId", { required: "Rol requerido" })}
      />

      <SelectField
        label="Categoría"
        placeholder="Seleccioná una categoría"
        options={categorias.map((c) => ({
          value: c.id,
          label: `${c.nombre} (cupo: $${(c.cuota - c.gasto).toLocaleString("es-AR")}${c.reserva > 0 ? ` + reserva: $${c.reserva.toLocaleString("es-AR")}` : ""})`,
        }))}
        error={errors.categoriaId?.message}
        {...register("categoriaId", { required: "Categoría requerida" })}
      />

      {selectedCategoria && (
        <div className="p-3 bg-bg-card rounded-xl border border-border-default text-sm space-y-1">
          <div className="flex justify-between">
            <span className="text-text-muted">Cuota:</span>
            <span className="text-accent-info">$ {selectedCategoria.cuota.toLocaleString("es-AR")}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-text-muted">Gastado:</span>
            <span className="text-accent-danger">$ {selectedCategoria.gasto.toLocaleString("es-AR")}</span>
          </div>
          <div className="flex justify-between font-semibold">
            <span className="text-text-muted">Cupo:</span>
            <span className={disponible > 0 ? "text-accent-success" : "text-accent-warning"}>
              $ {disponible.toLocaleString("es-AR")}
            </span>
          </div>
          {reserva > 0 && (
            <>
              <div className="flex justify-between">
                <span className="text-text-muted">Reserva:</span>
                <span className="text-accent-success">$ {reserva.toLocaleString("es-AR")}</span>
              </div>
              <div className="flex justify-between font-semibold border-t border-border-default pt-1">
                <span className="text-text-muted">Total disponible:</span>
                <span className="text-accent-success">$ {totalDisponible.toLocaleString("es-AR")}</span>
              </div>
            </>
          )}
        </div>
      )}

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

      <FormField
        label="Descripción"
        placeholder="Ej: Supermercado, Nafta, etc."
        error={errors.descripcion?.message}
        {...register("descripcion", { required: "Descripción requerida" })}
      />

      {error && (
        <div className="p-3 bg-accent-danger/20 border border-accent-danger/30 rounded-xl text-accent-danger text-sm">
          {error}
        </div>
      )}

      <button
        type="submit"
        disabled={loading}
        className="w-full py-2.5 bg-accent-primary hover:bg-accent-primary-hover text-white font-medium rounded-xl transition-all duration-200 disabled:opacity-50"
      >
        {loading ? "Registrando..." : "Registrar Gasto"}
      </button>
    </form>
  );
}
