import { useForm } from "react-hook-form";
import { useEffect } from "react";
import FormField from "@/shared/components/FormField";

interface RolFormData {
  nombre: string;
}

interface RolFormProps {
  onSubmit: (data: RolFormData) => void;
  loading?: boolean;
  defaultValues?: { nombre: string };
}

export default function RolForm({ onSubmit, loading, defaultValues }: RolFormProps) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<RolFormData>({
    defaultValues: defaultValues || {},
  });

  useEffect(() => {
    if (defaultValues) {
      reset(defaultValues);
    }
  }, [defaultValues, reset]);

  const handleFormSubmit = (data: RolFormData) => {
    onSubmit(data);
    if (!defaultValues) reset();
  };

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-4">
      <FormField
        label="Nombre del Rol"
        placeholder="Ej: Vivienda, Transporte, Alimentación"
        error={errors.nombre?.message}
        {...register("nombre", { required: "Nombre requerido" })}
      />
      <button
        type="submit"
        disabled={loading}
        className="w-full py-2.5 bg-accent-primary hover:bg-accent-primary-hover text-white font-medium rounded-xl transition-all duration-200 disabled:opacity-50"
      >
        {loading ? "Guardando..." : defaultValues ? "Guardar Cambios" : "Crear Rol"}
      </button>
    </form>
  );
}
