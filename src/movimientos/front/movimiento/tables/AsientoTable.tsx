import { ColumnDef } from "@tanstack/react-table";
import { Asiento } from "@/movimientos/back/movimiento/domain/movimiento";
import DataTable from "@/shared/components/DataTable";

interface AsientoTableProps {
  data: Asiento[];
}

export default function AsientoTable({ data }: AsientoTableProps) {
  const columns: ColumnDef<Asiento, any>[] = [
    {
      accessorKey: "fecha",
      header: "Fecha",
      cell: (info) => (
        <span className="text-text-primary text-xs">
          {new Date(info.getValue() + "T12:00:00").toLocaleDateString("es-AR")}
        </span>
      ),
    },
    {
      accessorKey: "cuenta",
      header: "Cuenta",
      cell: (info) => <span className="text-text-primary font-medium text-sm">{info.getValue()}</span>,
    },
    {
      accessorKey: "debe",
      header: "Debe",
      cell: (info) => {
        const val = Number(info.getValue());
        return val > 0 ? (
          <span className="text-accent-warning font-semibold">
            $ {val.toLocaleString("es-AR")}
          </span>
        ) : (
          <span className="text-text-muted">-</span>
        );
      },
    },
    {
      accessorKey: "haber",
      header: "Haber",
      cell: (info) => {
        const val = Number(info.getValue());
        return val > 0 ? (
          <span className="text-accent-info font-semibold">
            $ {val.toLocaleString("es-AR")}
          </span>
        ) : (
          <span className="text-text-muted">-</span>
        );
      },
    },
    {
      accessorKey: "descripcion",
      header: "Descripción",
      cell: (info) => <span className="text-text-secondary text-sm">{info.getValue()}</span>,
    },
  ];

  return <DataTable data={data} columns={columns} emptyMessage="No hay asientos" />;
}
