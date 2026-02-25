import { ColumnDef } from "@tanstack/react-table";
import { Rol } from "@/roles/back/rol/domain/rol";
import DataTable from "@/shared/components/DataTable";
import Link from "next/link";

interface RolTableProps {
  data: Rol[];
  onDelete: (id: string) => void;
  onEdit?: (rol: Rol) => void;
}

export default function RolTable({ data, onDelete, onEdit }: RolTableProps) {
  const columns: ColumnDef<Rol, any>[] = [
    {
      accessorKey: "nombre",
      header: "Nombre",
      cell: (info) => (
        <Link
          href={`/roles/${info.row.original.id}`}
          className="text-accent-primary-hover hover:underline font-medium"
        >
          {info.getValue()}
        </Link>
      ),
    },
    {
      id: "categorias",
      header: "Categorías",
      cell: ({ row }) => (
        <span className="text-text-primary">{row.original.categorias.length}</span>
      ),
    },
    {
      id: "totalCuota",
      header: "Total Cuota",
      cell: ({ row }) => {
        const total = row.original.categorias.reduce((sum, c) => sum + c.cuota, 0);
        return (
          <span className="text-accent-info font-semibold">
            $ {total.toLocaleString("es-AR")}
          </span>
        );
      },
    },
    {
      id: "totalGasto",
      header: "Total Gasto",
      cell: ({ row }) => {
        const total = row.original.categorias.reduce((sum, c) => sum + c.gasto, 0);
        return (
          <span className="text-accent-danger font-semibold">
            $ {total.toLocaleString("es-AR")}
          </span>
        );
      },
    },
    {
      id: "totalReserva",
      header: "Total Reserva",
      cell: ({ row }) => {
        const total = row.original.categorias.reduce((sum, c) => sum + c.reserva, 0);
        return (
          <span className="text-accent-success font-semibold">
            $ {total.toLocaleString("es-AR")}
          </span>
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

  return <DataTable data={data} columns={columns} emptyMessage="No hay roles creados" />;
}
