import { ColumnDef } from "@tanstack/react-table";
import { Movimiento } from "@/movimientos/back/movimiento/domain/movimiento";
import DataTable from "@/shared/components/DataTable";
import Badge from "@/shared/components/Badge";

interface MovimientoTableProps {
  data: Movimiento[];
  onDelete?: (id: string) => void;
}

export default function MovimientoTable({ data, onDelete }: MovimientoTableProps) {
  const columns: ColumnDef<Movimiento, any>[] = [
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
      accessorKey: "rolNombre",
      header: "Rol",
      cell: (info) => {
        const value = info.getValue();
        return value ? (
          <Badge text={value} variant="info" />
        ) : (
          <Badge text="Sin asignar" variant="warning" />
        );
      },
    },
    {
      accessorKey: "categoriaNombre",
      header: "Categoría",
      cell: (info) => {
        const value = info.getValue();
        return value ? (
          <span className="text-text-primary">{value}</span>
        ) : (
          <span className="text-accent-warning italic">Sin asignar</span>
        );
      },
    },
    {
      accessorKey: "descripcion",
      header: "Descripción",
      cell: (info) => <span className="text-text-secondary">{info.getValue()}</span>,
    },
    {
      accessorKey: "monto",
      header: "Monto",
      cell: (info) => (
        <span className="text-accent-danger font-semibold">
          $ {Number(info.getValue()).toLocaleString("es-AR")}
        </span>
      ),
    },
    {
      id: "acciones",
      header: "",
      cell: ({ row }) =>
        onDelete ? (
          <button
            onClick={() => onDelete(row.original.id)}
            className="text-accent-danger hover:text-red-300 transition-colors text-sm"
          >
            Eliminar
          </button>
        ) : null,
    },
  ];

  return <DataTable data={data} columns={columns} emptyMessage="No hay movimientos registrados" />;
}
