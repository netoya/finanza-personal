import { useState, useEffect } from "react";
import { useRouter } from "next/router";
import PageHeader from "@/shared/components/PageHeader";
import Card from "@/shared/components/Card";
import FormField from "@/shared/components/FormField";
import { fetchDatosPeriodo, aplicarConfiguracion } from "@/configuracion/front/apis/configuracion.api";
import { DatosPeriodoAnterior } from "@/configuracion/back/usecase/obtener-datos-periodo";

interface RolAjuste {
  id: string;
  nombre: string;
  cuotaAnterior: number;
  nuevaCuota: number;
  proporcion: number;
  categorias: CatAjuste[];
}

interface CatAjuste {
  id: string;
  nombre: string;
  cuotaAnterior: number;
  nuevaCuota: number;
  proporcion: number;
  gasto: number;
  reserva: number;
}

type WizardStep = "ingreso" | "roles" | "categorias" | "resumen";

export default function ConfiguracionPage() {
  const router = useRouter();
  const [step, setStep] = useState<WizardStep>("ingreso");
  const [datos, setDatos] = useState<DatosPeriodoAnterior | null>(null);
  const [nuevoIngreso, setNuevoIngreso] = useState(0);
  const [descripcionIngreso, setDescripcionIngreso] = useState("Ingreso mensual");
  const [rolesAjuste, setRolesAjuste] = useState<RolAjuste[]>([]);
  const [currentRolIdx, setCurrentRolIdx] = useState(0);
  const [currentCatIdx, setCurrentCatIdx] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Cargar datos del periodo anterior
  useEffect(() => {
    fetchDatosPeriodo()
      .then((d) => {
        setDatos(d);
        setNuevoIngreso(d.ingresoAnterior);
      })
      .catch(console.error);
  }, []);

  if (!datos) {
    return (
      <div className="flex items-center justify-center h-64 text-text-muted">
        Cargando datos del período anterior...
      </div>
    );
  }

  // ============================================
  // STEP 1: Confirmar ingreso
  // ============================================
  const handleConfirmIngreso = () => {
    if (nuevoIngreso <= 0) return;

    // Calcular distribución proporcional
    const totalCuotasAnterior = datos.totalCuotas;
    const factor = totalCuotasAnterior > 0 ? nuevoIngreso / totalCuotasAnterior : 1;

    const ajustes = datos.roles.map((rol) => ({
      id: rol.id,
      nombre: rol.nombre,
      cuotaAnterior: rol.cuotaTotal,
      nuevaCuota: Math.round(rol.cuotaTotal * factor),
      proporcion: rol.proporcion,
      categorias: rol.categorias.map((cat) => ({
        id: cat.id,
        nombre: cat.nombre,
        cuotaAnterior: cat.cuota,
        nuevaCuota: Math.round(cat.cuota * factor),
        proporcion: cat.proporcion,
        gasto: cat.gasto,
        reserva: cat.reserva,
      })),
    }));

    setRolesAjuste(ajustes);
    setStep("roles");
  };

  // ============================================
  // STEP 2: Ajustar distribución por roles
  // ============================================
  const handleUpdateRolCuota = (idx: number, value: number) => {
    const updated = [...rolesAjuste];
    updated[idx].nuevaCuota = value;
    setRolesAjuste(updated);
  };

  const handleConfirmRoles = () => {
    // Recalcular proporciones internas de cada rol
    const updated = rolesAjuste.map((rol) => {
      const factor = rol.cuotaAnterior > 0 ? rol.nuevaCuota / rol.cuotaAnterior : 1;
      return {
        ...rol,
        categorias: rol.categorias.map((cat) => ({
          ...cat,
          nuevaCuota: Math.round(cat.cuotaAnterior * factor),
        })),
      };
    });

    setRolesAjuste(updated);
    setCurrentRolIdx(0);
    setCurrentCatIdx(0);
    setStep("categorias");
  };

  // ============================================
  // STEP 3: Ajustar categorías una por una
  // ============================================
  const allCats: { rolIdx: number; catIdx: number; rolNombre: string; cat: CatAjuste }[] = [];
  rolesAjuste.forEach((rol, ri) => {
    rol.categorias.forEach((cat, ci) => {
      allCats.push({ rolIdx: ri, catIdx: ci, rolNombre: rol.nombre, cat });
    });
  });

  const currentFlatIdx = allCats.findIndex(
    (c) => c.rolIdx === currentRolIdx && c.catIdx === currentCatIdx
  );
  const totalCats = allCats.length;
  const currentCatData = allCats[currentFlatIdx] || null;

  const handleUpdateCatCuota = (value: number) => {
    if (!currentCatData) return;
    const updated = [...rolesAjuste];
    updated[currentCatData.rolIdx].categorias[currentCatData.catIdx].nuevaCuota = value;
    setRolesAjuste(updated);
  };

  const handleNextCat = () => {
    const nextIdx = currentFlatIdx + 1;
    if (nextIdx >= totalCats) {
      // Recalcular totales de rol basados en categorías ajustadas
      const updated = rolesAjuste.map((rol) => ({
        ...rol,
        nuevaCuota: rol.categorias.reduce((s, c) => s + c.nuevaCuota, 0),
      }));
      setRolesAjuste(updated);
      setStep("resumen");
    } else {
      const next = allCats[nextIdx];
      setCurrentRolIdx(next.rolIdx);
      setCurrentCatIdx(next.catIdx);
    }
  };

  const handlePrevCat = () => {
    const prevIdx = currentFlatIdx - 1;
    if (prevIdx < 0) {
      setStep("roles");
    } else {
      const prev = allCats[prevIdx];
      setCurrentRolIdx(prev.rolIdx);
      setCurrentCatIdx(prev.catIdx);
    }
  };

  // ============================================
  // STEP 4: Resumen y aplicar
  // ============================================
  const handleAplicar = async () => {
    setLoading(true);
    setError("");
    try {
      await aplicarConfiguracion({
        ingreso: {
          descripcion: descripcionIngreso,
          monto: nuevoIngreso,
          fecha: new Date().toISOString().split("T")[0],
        },
        roles: rolesAjuste.map((r) => ({
          id: r.id,
          categorias: r.categorias.map((c) => ({
            id: c.id,
            nuevaCuota: c.nuevaCuota,
          })),
        })),
      });
      router.push("/");
    } catch (e: any) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  // ============================================
  // Steps indicator
  // ============================================
  const steps: { key: WizardStep; label: string; icon: string }[] = [
    { key: "ingreso", label: "Ingreso", icon: "💰" },
    { key: "roles", label: "Roles", icon: "📋" },
    { key: "categorias", label: "Categorías", icon: "📝" },
    { key: "resumen", label: "Confirmar", icon: "✅" },
  ];
  const stepIndex = steps.findIndex((s) => s.key === step);

  const totalNuevasCuotas = rolesAjuste.reduce((s, r) => s + r.nuevaCuota, 0);
  const diferencia = nuevoIngreso - totalNuevasCuotas;

  return (
    <div>
      <PageHeader
        title="Configurar Nuevo Período"
        subtitle="Paso a paso para confirmar tu ingreso y distribución"
        icon="🔄"
      />

      {/* Stepper */}
      <div className="flex items-center justify-center gap-2 mb-8">
        {steps.map((s, i) => (
          <div key={s.key} className="flex items-center gap-2">
            <div
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                i === stepIndex
                  ? "bg-accent-primary text-white"
                  : i < stepIndex
                  ? "bg-accent-success/20 text-accent-success"
                  : "bg-bg-card text-text-muted"
              }`}
            >
              <span>{s.icon}</span>
              <span className="hidden md:inline">{s.label}</span>
            </div>
            {i < steps.length - 1 && (
              <div className={`w-8 h-0.5 ${i < stepIndex ? "bg-accent-success" : "bg-border-default"}`} />
            )}
          </div>
        ))}
      </div>

      {/* STEP 1: Ingreso */}
      {step === "ingreso" && (
        <div className="max-w-lg mx-auto">
          <Card>
            <h2 className="text-lg font-semibold text-text-primary mb-4">
              ¿Cuánto ingresás este período?
            </h2>

            {datos.ingresoAnterior > 0 && (
              <div className="p-3 bg-accent-info/10 border border-accent-info/20 rounded-xl mb-4">
                <p className="text-sm text-text-muted">Período anterior</p>
                <p className="text-xl font-bold text-accent-info">
                  $ {datos.ingresoAnterior.toLocaleString("es-AR")}
                </p>
              </div>
            )}

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-text-secondary mb-1">
                  Ingreso del nuevo período
                </label>
                <input
                  type="number"
                  value={nuevoIngreso || ""}
                  onChange={(e) => setNuevoIngreso(Number(e.target.value))}
                  className="w-full px-4 py-3 bg-bg-primary border border-border-default rounded-xl text-text-primary focus:outline-none focus:border-accent-primary text-lg"
                  placeholder="0"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-text-secondary mb-1">
                  Descripción
                </label>
                <input
                  type="text"
                  value={descripcionIngreso}
                  onChange={(e) => setDescripcionIngreso(e.target.value)}
                  className="w-full px-4 py-3 bg-bg-primary border border-border-default rounded-xl text-text-primary focus:outline-none focus:border-accent-primary"
                  placeholder="Ej: Sueldo marzo"
                />
              </div>

              {datos.ingresoAnterior > 0 && nuevoIngreso !== datos.ingresoAnterior && (
                <div className={`p-3 rounded-xl border text-sm ${
                  nuevoIngreso > datos.ingresoAnterior
                    ? "bg-accent-success/10 border-accent-success/20 text-accent-success"
                    : "bg-accent-warning/10 border-accent-warning/20 text-accent-warning"
                }`}>
                  {nuevoIngreso > datos.ingresoAnterior ? "📈" : "📉"}{" "}
                  Diferencia: $ {Math.abs(nuevoIngreso - datos.ingresoAnterior).toLocaleString("es-AR")}
                  {" "}({nuevoIngreso > datos.ingresoAnterior ? "+" : "-"}
                  {Math.round(Math.abs(nuevoIngreso - datos.ingresoAnterior) / datos.ingresoAnterior * 100)}%)
                </div>
              )}
            </div>

            <button
              onClick={handleConfirmIngreso}
              disabled={nuevoIngreso <= 0}
              className="w-full mt-6 py-3 bg-accent-primary hover:bg-accent-primary-hover text-white font-medium rounded-xl transition-all duration-200 disabled:opacity-50"
            >
              Continuar →
            </button>
          </Card>
        </div>
      )}

      {/* STEP 2: Roles */}
      {step === "roles" && (
        <div className="max-w-2xl mx-auto">
          <Card>
            <h2 className="text-lg font-semibold text-text-primary mb-2">
              Distribución por roles
            </h2>
            <p className="text-text-muted text-sm mb-4">
              Basado en las proporciones del período anterior, ajustado al nuevo ingreso de{" "}
              <span className="text-accent-success font-semibold">$ {nuevoIngreso.toLocaleString("es-AR")}</span>
            </p>

            <div className="space-y-3">
              {rolesAjuste.map((rol, idx) => (
                <div
                  key={rol.id}
                  className="p-4 bg-bg-primary rounded-xl border border-border-default"
                >
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <span className="font-medium text-text-primary">{rol.nombre}</span>
                      <span className="text-xs text-text-muted ml-2">
                        ({Math.round(rol.proporcion * 100)}%)
                      </span>
                    </div>
                    <div className="text-xs text-text-muted">
                      Anterior: $ {rol.cuotaAnterior.toLocaleString("es-AR")}
                    </div>
                  </div>
                  <input
                    type="number"
                    value={rol.nuevaCuota || ""}
                    onChange={(e) => handleUpdateRolCuota(idx, Number(e.target.value))}
                    className="w-full px-3 py-2 bg-bg-card border border-border-default rounded-lg text-text-primary focus:outline-none focus:border-accent-primary"
                  />
                </div>
              ))}
            </div>

            {/* Total y diferencia */}
            <div className="mt-4 p-3 bg-bg-primary rounded-xl border border-border-default">
              <div className="flex justify-between text-sm">
                <span className="text-text-muted">Total asignado:</span>
                <span className="text-text-primary font-semibold">
                  $ {totalNuevasCuotas.toLocaleString("es-AR")}
                </span>
              </div>
              <div className="flex justify-between text-sm mt-1">
                <span className="text-text-muted">Sin asignar:</span>
                <span className={`font-semibold ${diferencia >= 0 ? "text-accent-success" : "text-accent-danger"}`}>
                  $ {diferencia.toLocaleString("es-AR")}
                </span>
              </div>
            </div>

            <div className="flex gap-3 mt-6">
              <button
                onClick={() => setStep("ingreso")}
                className="flex-1 py-3 bg-bg-card border border-border-default text-text-primary font-medium rounded-xl hover:bg-bg-primary transition-all"
              >
                ← Volver
              </button>
              <button
                onClick={handleConfirmRoles}
                className="flex-1 py-3 bg-accent-primary hover:bg-accent-primary-hover text-white font-medium rounded-xl transition-all duration-200"
              >
                Ajustar categorías →
              </button>
            </div>
          </Card>
        </div>
      )}

      {/* STEP 3: Categorías una por una */}
      {step === "categorias" && currentCatData && (
        <div className="max-w-lg mx-auto">
          <Card>
            <div className="flex items-center justify-between mb-4">
              <div>
                <span className="text-xs text-text-muted uppercase tracking-wider">
                  {currentCatData.rolNombre}
                </span>
                <h2 className="text-lg font-semibold text-text-primary">
                  {currentCatData.cat.nombre}
                </h2>
              </div>
              <span className="text-sm text-text-muted bg-bg-primary px-3 py-1 rounded-full">
                {currentFlatIdx + 1} / {totalCats}
              </span>
            </div>

            {/* Progress bar */}
            <div className="w-full bg-bg-primary rounded-full h-1.5 mb-6">
              <div
                className="h-1.5 rounded-full bg-accent-primary transition-all"
                style={{ width: `${((currentFlatIdx + 1) / totalCats) * 100}%` }}
              />
            </div>

            <div className="space-y-3 mb-6">
              <div className="flex justify-between p-3 bg-bg-primary rounded-xl">
                <span className="text-text-muted text-sm">Cuota anterior</span>
                <span className="text-accent-info font-medium">
                  $ {currentCatData.cat.cuotaAnterior.toLocaleString("es-AR")}
                </span>
              </div>
              <div className="flex justify-between p-3 bg-bg-primary rounded-xl">
                <span className="text-text-muted text-sm">Proporción en el rol</span>
                <span className="text-text-primary font-medium">
                  {Math.round(currentCatData.cat.proporcion * 100)}%
                </span>
              </div>
              {currentCatData.cat.reserva > 0 && (
                <div className="flex justify-between p-3 bg-accent-success/10 rounded-xl border border-accent-success/20">
                  <span className="text-text-muted text-sm">Reserva acumulada</span>
                  <span className="text-accent-success font-medium">
                    $ {currentCatData.cat.reserva.toLocaleString("es-AR")}
                  </span>
                </div>
              )}

              <div>
                <label className="block text-sm font-medium text-text-secondary mb-1">
                  Nueva cuota
                </label>
                <input
                  type="number"
                  value={currentCatData.cat.nuevaCuota || ""}
                  onChange={(e) => handleUpdateCatCuota(Number(e.target.value))}
                  className="w-full px-4 py-3 bg-bg-primary border border-border-default rounded-xl text-text-primary focus:outline-none focus:border-accent-primary text-lg"
                />
              </div>

              {currentCatData.cat.nuevaCuota !== currentCatData.cat.cuotaAnterior && (
                <div className={`p-3 rounded-xl border text-sm ${
                  currentCatData.cat.nuevaCuota > currentCatData.cat.cuotaAnterior
                    ? "bg-accent-success/10 border-accent-success/20 text-accent-success"
                    : "bg-accent-warning/10 border-accent-warning/20 text-accent-warning"
                }`}>
                  {currentCatData.cat.nuevaCuota > currentCatData.cat.cuotaAnterior ? "📈" : "📉"}{" "}
                  Diferencia: $ {Math.abs(currentCatData.cat.nuevaCuota - currentCatData.cat.cuotaAnterior).toLocaleString("es-AR")}
                </div>
              )}
            </div>

            <div className="flex gap-3">
              <button
                onClick={handlePrevCat}
                className="flex-1 py-3 bg-bg-card border border-border-default text-text-primary font-medium rounded-xl hover:bg-bg-primary transition-all"
              >
                ← {currentFlatIdx === 0 ? "Volver a roles" : "Anterior"}
              </button>
              <button
                onClick={handleNextCat}
                className="flex-1 py-3 bg-accent-primary hover:bg-accent-primary-hover text-white font-medium rounded-xl transition-all duration-200"
              >
                {currentFlatIdx === totalCats - 1 ? "Ver resumen →" : "Siguiente →"}
              </button>
            </div>
          </Card>
        </div>
      )}

      {/* STEP 4: Resumen */}
      {step === "resumen" && (
        <div className="max-w-2xl mx-auto">
          <Card>
            <h2 className="text-lg font-semibold text-text-primary mb-4">
              Resumen del nuevo período
            </h2>

            {/* Ingreso */}
            <div className="p-4 bg-accent-success/10 border border-accent-success/20 rounded-xl mb-4">
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-sm text-text-muted">Nuevo ingreso</p>
                  <p className="text-xl font-bold text-accent-success">
                    $ {nuevoIngreso.toLocaleString("es-AR")}
                  </p>
                </div>
                <span className="text-2xl">💰</span>
              </div>
            </div>

            {/* Roles y categorías */}
            <div className="space-y-3 mb-4">
              {rolesAjuste.map((rol) => (
                <div key={rol.id} className="p-4 bg-bg-primary rounded-xl border border-border-default">
                  <div className="flex justify-between items-center mb-2">
                    <h3 className="font-semibold text-text-primary">{rol.nombre}</h3>
                    <span className="text-accent-info font-semibold">
                      $ {rol.nuevaCuota.toLocaleString("es-AR")}
                    </span>
                  </div>
                  <div className="space-y-1">
                    {rol.categorias.map((cat) => (
                      <div key={cat.id} className="flex justify-between text-sm pl-4">
                        <span className="text-text-secondary">{cat.nombre}</span>
                        <div className="flex items-center gap-2">
                          {cat.nuevaCuota !== cat.cuotaAnterior && (
                            <span className="text-xs text-text-muted line-through">
                              $ {cat.cuotaAnterior.toLocaleString("es-AR")}
                            </span>
                          )}
                          <span className="text-text-primary font-medium">
                            $ {cat.nuevaCuota.toLocaleString("es-AR")}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Total */}
            <div className="p-3 bg-bg-primary rounded-xl border border-border-default mb-6">
              <div className="flex justify-between text-sm">
                <span className="text-text-muted">Total asignado</span>
                <span className="text-text-primary font-semibold">
                  $ {totalNuevasCuotas.toLocaleString("es-AR")}
                </span>
              </div>
              <div className="flex justify-between text-sm mt-1">
                <span className="text-text-muted">Sin asignar</span>
                <span className={`font-semibold ${diferencia >= 0 ? "text-accent-success" : "text-accent-danger"}`}>
                  $ {diferencia.toLocaleString("es-AR")}
                </span>
              </div>
            </div>

            {error && (
              <div className="p-3 bg-accent-danger/20 border border-accent-danger/30 rounded-xl text-accent-danger text-sm mb-4">
                {error}
              </div>
            )}

            <div className="flex gap-3">
              <button
                onClick={() => {
                  setCurrentRolIdx(0);
                  setCurrentCatIdx(0);
                  setStep("categorias");
                }}
                className="flex-1 py-3 bg-bg-card border border-border-default text-text-primary font-medium rounded-xl hover:bg-bg-primary transition-all"
              >
                ← Ajustar
              </button>
              <button
                onClick={handleAplicar}
                disabled={loading}
                className="flex-1 py-3 bg-accent-success hover:bg-emerald-400 text-white font-medium rounded-xl transition-all duration-200 disabled:opacity-50"
              >
                {loading ? "Aplicando..." : "✅ Confirmar y aplicar"}
              </button>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}
