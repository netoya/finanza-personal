import { useForm } from "react-hook-form";
import { useEffect } from "react";
import FormField from "@/shared/components/FormField";

interface CategoriaFormData {
  nombre: string;
  cuota: number;
}

interface CategoriaFormProps {
  onSubmit: (data: CategoriaFormData) => void;
  loading?: boolean;
  defaultValues?: { nombre: string; cuota: number };
}

export default function CategoriaForm({ onSubmit, loading, defaultValues }: CategoriaFormProps) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CategoriaFormData>({
    defaultValues: defaultValues || {},
  });

  useEffect(() => {
    if (defaultValues) {
      reset(defaultValues);
    }
  }, [defaultValues, reset]);

  const handleFormSubmit = (data: CategoriaFormData) => {
    onSubmit(data);
    if (!defaultValues) reset();
  };

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-4">
      <FormField
        label="Nombre de la Categoría"
        placeholder="Ej: Alquiler, Combustible, Supermercado"
        error={errors.nombre?.message}
        {...register("nombre", { required: "Nombre requerido" })}
      />
      <FormField
        label="Cuota (monto asignado)"
        type="number"
        placeholder="0"
        error={errors.cuota?.message}
        {...register("cuota", {
          required: "Cuota requerida",
          valueAsNumber: true,
          min: { value: 1, message: "Debe ser mayor a 0" },
        })}
      />
      <button
        type="submit"
        disabled={loading}
        className="w-full py-2.5 bg-accent-success hover:bg-emerald-400 text-white font-medium rounded-xl transition-all duration-200 disabled:opacity-50"
      >
        {loading ? "Guardando..." : defaultValues ? "Guardar Cambios" : "Agregar Categoría"}
      </button>
    </form>
  );
}
