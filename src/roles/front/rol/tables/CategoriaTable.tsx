import { ColumnDef } from "@tanstack/react-table";
import { Categoria } from "@/roles/back/rol/domain/rol";
import DataTable from "@/shared/components/DataTable";
import Badge from "@/shared/components/Badge";

interface CategoriaTableProps {
  data: Categoria[];
  onDelete: (id: string) => void;
  onEdit?: (categoria: Categoria) => void;
}

export default function CategoriaTable({ data, onDelete, onEdit }: CategoriaTableProps) {
  const columns: ColumnDef<Categoria, any>[] = [
    {
      accessorKey: "nombre",
      header: "Categoría",
      cell: (info) => <span className="text-text-primary font-medium">{info.getValue()}</span>,
    },
    {
      accessorKey: "cuota",
      header: "Cuota",
      cell: (info) => (
        <span className="text-accent-info font-semibold">
          $ {Number(info.getValue()).toLocaleString("es-AR")}
        </span>
      ),
    },
    {
      accessorKey: "gasto",
      header: "Gasto",
      cell: (info) => (
        <span className="text-accent-danger font-semibold">
          $ {Number(info.getValue()).toLocaleString("es-AR")}
        </span>
      ),
    },
    {
      id: "disponible",
      header: "Disponible",
      cell: ({ row }) => {
        const disponible = row.original.cuota - row.original.gasto;
        return (
          <span className={`font-semibold ${disponible > 0 ? "text-accent-success" : "text-accent-warning"}`}>
            $ {disponible.toLocaleString("es-AR")}
          </span>
        );
      },
    },
    {
      accessorKey: "reserva",
      header: "Reserva",
      cell: (info) => {
        const val = Number(info.getValue());
        return val > 0 ? (
          <Badge text={`$ ${val.toLocaleString("es-AR")}`} variant="success" />
        ) : (
          <span className="text-text-muted">$ 0</span>
        );
      },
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

  return <DataTable data={data} columns={columns} emptyMessage="No hay categorías" />;
}
