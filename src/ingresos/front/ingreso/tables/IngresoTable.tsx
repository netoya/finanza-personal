import { ColumnDef } from "@tanstack/react-table";
import { Ingreso } from "@/ingresos/back/ingreso/domain/ingreso";
import DataTable from "@/shared/components/DataTable";

interface IngresoTableProps {
  data: Ingreso[];
  onDelete: (id: string) => void;
  onEdit?: (ingreso: Ingreso) => void;
}

export default function IngresoTable({ data, onDelete, onEdit }: IngresoTableProps) {
  const columns: ColumnDef<Ingreso, any>[] = [
    {
      accessorKey: "fecha",
      header: "Fecha",
      cell: (info) => (
        <span className="text-text-primary font-medium">
          {new Date(info.getValue() + "T12:00:00").toLocaleDateString("es-AR")}
        </span>
      ),
    },
    {
      accessorKey: "descripcion",
      header: "Descripción",
      cell: (info) => <span className="text-text-primary">{info.getValue()}</span>,
    },
    {
      accessorKey: "monto",
      header: "Monto",
      cell: (info) => (
        <span className="text-accent-success font-semibold">
          $ {Number(info.getValue()).toLocaleString("es-AR")}
        </span>
      ),
    },
    {
      id: "acciones",
      header: "",
      cell: ({ row }) => (
        <div className="flex gap-3">
          {onEdit && (
            <button
              onClick={() => onEdit(row.original)}
              className="text-accent-info hover:text-blue-300 transition-colors text-sm"
            >
              Editar
            </button>
          )}
          <button
            onClick={() => onDelete(row.original.id)}
            className="text-accent-danger hover:text-red-300 transition-colors text-sm"
          >
            Eliminar
          </button>
        </div>
      ),
    },
  ];

  return <DataTable data={data} columns={columns} emptyMessage="No hay ingresos registrados" />;
}
