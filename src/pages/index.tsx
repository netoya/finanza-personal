import { useState, useEffect } from "react";
import Link from "next/link";
import PageHeader from "@/shared/components/PageHeader";
import Card from "@/shared/components/Card";
import { fetchIngresos } from "@/ingresos/front/ingreso/apis/ingreso.api";
import { fetchRoles } from "@/roles/front/rol/apis/rol.api";
import { fetchMovimientos } from "@/movimientos/front/movimiento/apis/movimiento.api";
import { Ingreso } from "@/ingresos/back/ingreso/domain/ingreso";
import { Rol } from "@/roles/back/rol/domain/rol";
import { Movimiento } from "@/movimientos/back/movimiento/domain/movimiento";

export default function Dashboard() {
  const [ingresos, setIngresos] = useState<Ingreso[]>([]);
  const [roles, setRoles] = useState<Rol[]>([]);
  const [movimientos, setMovimientos] = useState<Movimiento[]>([]);

  useEffect(() => {
    fetchIngresos().then(setIngresos).catch(console.error);
    fetchRoles().then(setRoles).catch(console.error);
    fetchMovimientos()
      .then((d) => setMovimientos(d.movimientos))
      .catch(console.error);
  }, []);

  const totalIngresos = ingresos.reduce((s, i) => s + i.monto, 0);
  const totalCuotas = roles.reduce(
    (s, r) => s + r.categorias.reduce((s2, c) => s2 + c.cuota, 0),
    0
  );
  const totalGastos = roles.reduce(
    (s, r) => s + r.categorias.reduce((s2, c) => s2 + c.gasto, 0),
    0
  );
  const totalReservas = roles.reduce(
    (s, r) => s + r.categorias.reduce((s2, c) => s2 + c.reserva, 0),
    0
  );
  const totalDisponible = totalCuotas - totalGastos;
  const saldoNoAsignado = totalIngresos - totalCuotas;

  // Gastos sin asignar
  const sinAsignar = movimientos.filter((m) => !m.rolId);
  const totalSinAsignar = sinAsignar.reduce((s, m) => s + m.monto, 0);

  const quickActions = [
    { href: "/configuracion", label: "Nuevo Período", icon: "🔄", color: "bg-accent-primary/20 border-accent-primary/30 text-accent-primary" },
    { href: "/ingresos", label: "Cargar Ingreso", icon: "💰", color: "bg-accent-success/20 border-accent-success/30 text-accent-success" },
    { href: "/roles", label: "Gestionar Roles", icon: "📋", color: "bg-accent-info/20 border-accent-info/30 text-accent-info" },
    { href: "/movimientos", label: "Registrar Gasto", icon: "📝", color: "bg-accent-primary/20 border-accent-primary/30 text-accent-primary" },
    { href: "/cierre", label: "Cierre Mensual", icon: "🔒", color: "bg-accent-warning/20 border-accent-warning/30 text-accent-warning" },
  ];

  return (
    <div>
      <PageHeader
        title="Dashboard"
        subtitle="Resumen de tus finanzas personales"
        icon="📊"
      />

      {/* Alert: gastos sin asignar */}
      {sinAsignar.length > 0 && (
        <Link href="/asignar">
          <div className="mb-6 p-4 bg-accent-warning/15 border border-accent-warning/30 rounded-2xl flex items-center justify-between hover:bg-accent-warning/20 transition-all cursor-pointer">
            <div className="flex items-center gap-3">
              <span className="text-2xl">📥</span>
              <div>
                <p className="text-text-primary font-semibold">
                  {sinAsignar.length} gasto{sinAsignar.length > 1 ? "s" : ""} sin asignar
                </p>
                <p className="text-text-muted text-sm">
                  $ {totalSinAsignar.toLocaleString("es-AR")} pendientes de clasificar
                </p>
              </div>
            </div>
            <span className="text-accent-warning font-medium text-sm">Asignar →</span>
          </div>
        </Link>
      )}

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
        <Card>
          <p className="text-text-muted text-xs uppercase tracking-wider">Ingresos</p>
          <p className="text-2xl font-bold text-accent-success mt-2">
            $ {totalIngresos.toLocaleString("es-AR")}
          </p>
          <p className="text-text-muted text-xs mt-1">{ingresos.length} registrados</p>
        </Card>
        <Card>
          <p className="text-text-muted text-xs uppercase tracking-wider">Cuotas Asignadas</p>
          <p className="text-2xl font-bold text-accent-info mt-2">
            $ {totalCuotas.toLocaleString("es-AR")}
          </p>
          <p className="text-text-muted text-xs mt-1">{roles.length} roles</p>
        </Card>
        <Card>
          <p className="text-text-muted text-xs uppercase tracking-wider">Total Gastado</p>
          <p className="text-2xl font-bold text-accent-danger mt-2">
            $ {totalGastos.toLocaleString("es-AR")}
          </p>
          <p className="text-text-muted text-xs mt-1">{movimientos.length} movimientos</p>
        </Card>
        <Card>
          <p className="text-text-muted text-xs uppercase tracking-wider">Disponible</p>
          <p className={`text-2xl font-bold mt-2 ${totalDisponible >= 0 ? "text-accent-success" : "text-accent-warning"}`}>
            $ {totalDisponible.toLocaleString("es-AR")}
          </p>
          <p className="text-text-muted text-xs mt-1">cuotas - gastos</p>
        </Card>
        <Card>
          <p className="text-text-muted text-xs uppercase tracking-wider">Reservas</p>
          <p className="text-2xl font-bold text-accent-success mt-2">
            $ {totalReservas.toLocaleString("es-AR")}
          </p>
          <p className="text-text-muted text-xs mt-1">acumuladas</p>
        </Card>
        <Card>
          <p className="text-text-muted text-xs uppercase tracking-wider">Saldo No Asignado</p>
          <p className={`text-2xl font-bold mt-2 ${saldoNoAsignado >= 0 ? "text-accent-success" : "text-accent-danger"}`}>
            $ {saldoNoAsignado.toLocaleString("es-AR")}
          </p>
          <p className="text-text-muted text-xs mt-1">ingresos - cuotas</p>
        </Card>
      </div>

      {/* Quick Actions */}
      <h2 className="text-lg font-semibold text-text-primary mb-4">Acciones Rápidas</h2>
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-8">
        {quickActions.map((action) => (
          <Link key={action.href} href={action.href}>
            <div className={`p-5 rounded-2xl border ${action.color} transition-all duration-200 hover:scale-[1.02] cursor-pointer`}>
              <span className="text-2xl">{action.icon}</span>
              <p className="font-medium mt-2 text-sm">{action.label}</p>
            </div>
          </Link>
        ))}
      </div>

      {/* Roles Overview with KPIs */}
      {roles.length > 0 && (
        <>
          <h2 className="text-lg font-semibold text-text-primary mb-4">Resumen por Rol</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {roles.map((rol) => {
              const cuota = rol.categorias.reduce((s, c) => s + c.cuota, 0);
              const gasto = rol.categorias.reduce((s, c) => s + c.gasto, 0);
              const reserva = rol.categorias.reduce((s, c) => s + c.reserva, 0);
              const pct = cuota > 0 ? Math.round((gasto / cuota) * 100) : 0;
              const eficiencia = cuota > 0 ? Math.round(((cuota - gasto) / cuota) * 100) : 100;
              return (
                <Link key={rol.id} href={`/roles/${rol.id}`}>
                  <Card className="hover:border-accent-primary/40 transition-all duration-200 cursor-pointer">
                    <div className="flex justify-between items-start">
                      <h3 className="font-semibold text-text-primary">{rol.nombre}</h3>
                      <span className="text-xs text-text-muted">{rol.categorias.length} cat.</span>
                    </div>
                    <div className="mt-3">
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-text-muted">Uso</span>
                        <span className={`font-medium ${pct > 80 ? "text-accent-danger" : "text-accent-success"}`}>
                          {pct}%
                        </span>
                      </div>
                      <div className="w-full bg-bg-primary rounded-full h-2">
                        <div
                          className={`h-2 rounded-full transition-all ${
                            pct > 80 ? "bg-accent-danger" : pct > 50 ? "bg-accent-warning" : "bg-accent-success"
                          }`}
                          style={{ width: `${Math.min(pct, 100)}%` }}
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-2 text-xs mt-3">
                        <div>
                          <span className="text-text-muted">Gastado</span>
                          <p className="text-accent-danger font-medium">$ {gasto.toLocaleString("es-AR")}</p>
                        </div>
                        <div>
                          <span className="text-text-muted">Cuota</span>
                          <p className="text-accent-info font-medium">$ {cuota.toLocaleString("es-AR")}</p>
                        </div>
                        <div>
                          <span className="text-text-muted">Eficiencia</span>
                          <p className={`font-medium ${eficiencia >= 50 ? "text-accent-success" : "text-accent-warning"}`}>
                            {eficiencia}%
                          </p>
                        </div>
                        <div>
                          <span className="text-text-muted">Reserva</span>
                          <p className="text-accent-success font-medium">$ {reserva.toLocaleString("es-AR")}</p>
                        </div>
                      </div>
                    </div>
                  </Card>
                </Link>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}
