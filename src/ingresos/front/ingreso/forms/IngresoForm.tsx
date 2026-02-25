import { useForm } from "react-hook-form";
import { useEffect } from "react";
import FormField from "@/shared/components/FormField";

interface IngresoFormData {
  descripcion: string;
  monto: number;
  fecha: string;
}

interface IngresoFormProps {
  onSubmit: (data: IngresoFormData) => void;
  loading?: boolean;
  defaultValues?: { descripcion: string; monto: number; fecha: string };
}

export default function IngresoForm({ onSubmit, loading, defaultValues }: IngresoFormProps) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<IngresoFormData>({
    defaultValues: defaultValues || {
      fecha: new Date().toISOString().split("T")[0],
    },
  });

  useEffect(() => {
    if (defaultValues) {
      reset(defaultValues);
    }
  }, [defaultValues, reset]);

  const handleFormSubmit = (data: IngresoFormData) => {
    onSubmit(data);
    if (!defaultValues) reset();
  };

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-4">
      <FormField
        label="Descripción"
        placeholder="Ej: Sueldo mensual"
        error={errors.descripcion?.message}
        {...register("descripcion", { required: "Descripción requerida" })}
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
      <FormField
        label="Fecha"
        type="date"
        error={errors.fecha?.message}
        {...register("fecha", { required: "Fecha requerida" })}
      />
      <button
        type="submit"
        disabled={loading}
        className="w-full py-2.5 bg-accent-primary hover:bg-accent-primary-hover text-white font-medium rounded-xl transition-all duration-200 disabled:opacity-50"
      >
        {loading ? "Guardando..." : defaultValues ? "Guardar Cambios" : "Agregar Ingreso"}
      </button>
    </form>
  );
}
