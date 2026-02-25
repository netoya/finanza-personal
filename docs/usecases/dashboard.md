# Casos de Uso – Dashboard

## Pantalla

**Ruta:** `/`  
**Componente:** `src/pages/index.tsx` → `Dashboard`

## Descripción

Pantalla principal del sistema. Presenta un resumen general de las finanzas personales con métricas agregadas y accesos rápidos a las operaciones principales.

## Pre-requisitos

- Ninguno. El dashboard funciona incluso sin datos cargados.
- Para que muestre datos significativos se necesitan:
  - Al menos un **ingreso** cargado
  - Al menos un **rol** con categorías configuradas
  - Al menos un **movimiento** registrado

## Casos de Uso

### CU-DASH-01: Visualizar Resumen Financiero

**Actor:** Usuario  
**Pre-condición:** El sistema tiene datos cargados  
**Flujo:**

1. El usuario accede a `/`
2. El sistema consulta las APIs de ingresos, roles y movimientos
3. Se calculan y muestran 5 métricas:
   - **Total Ingresos**: suma de todos los ingresos registrados
   - **Cuotas Asignadas**: suma de cuotas de todas las categorías de todos los roles
   - **Total Gastado**: suma de gastos de todas las categorías
   - **Disponible**: cuotas - gastos
   - **Reservas**: total de reservas acumuladas
4. Se muestra el resumen por rol con barra de progreso de uso (%)

**Post-condición:** El usuario tiene visibilidad completa de su estado financiero

### CU-DASH-02: Acceso Rápido a Módulos

**Actor:** Usuario  
**Flujo:**

1. El usuario visualiza las 4 acciones rápidas
2. Hace clic en una de ellas:
   - 💰 Cargar Ingreso → `/ingresos`
   - 📋 Gestionar Roles → `/roles`
   - 📝 Registrar Gasto → `/movimientos`
   - 🔒 Cierre Mensual → `/cierre`
3. El sistema navega a la pantalla correspondiente

### CU-DASH-03: Ver Detalle de Rol desde Dashboard

**Actor:** Usuario  
**Pre-condición:** Existe al menos un rol con categorías  
**Flujo:**

1. El usuario ve las tarjetas de resumen por rol con porcentaje de uso
2. Hace clic en una tarjeta de rol
3. El sistema navega a `/roles/{id}` mostrando el detalle del rol
