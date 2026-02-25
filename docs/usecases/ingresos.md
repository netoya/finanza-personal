# Casos de Uso – Ingresos

## Pantalla

**Ruta:** `/ingresos`  
**Componente:** `src/pages/ingresos.tsx` → `IngresoPage`

## Descripción

Pantalla de gestión de ingresos personales. Permite registrar uno o varios ingresos y ver un resumen con totales.

## Pre-requisitos

- Ninguno. El módulo de ingresos es independiente.

## Casos de Uso

### CU-ING-01: Listar Ingresos

**Actor:** Usuario  
**Pre-condición:** Ninguna  
**Flujo:**

1. El usuario navega a `/ingresos`
2. El sistema consulta `GET /api/ingresos`
3. Se muestran las tarjetas de resumen:
   - Total Ingresos (suma)
   - Cantidad
   - Promedio
4. Se muestra la tabla con todos los ingresos (fecha, descripción, monto)

**Post-condición:** El usuario ve todos sus ingresos registrados

---

### CU-ING-02: Crear Ingreso

**Actor:** Usuario  
**Pre-condición:** Ninguna  
**Flujo:**

1. El usuario hace clic en "+ Nuevo Ingreso"
2. Se abre el modal con el formulario
3. El usuario completa:
   - **Descripción** (obligatorio) – Ej: "Sueldo mensual"
   - **Monto** (obligatorio, > 0) – Ej: 500000
   - **Fecha** (obligatorio, default: hoy)
4. Hace clic en "Agregar Ingreso"
5. El sistema envía `POST /api/ingresos` con los datos
6. El backend genera un UUID y persiste en `data/ingresos.json`
7. Se cierra el modal y se actualiza la tabla

**Flujo alternativo:**

- 4a. Si faltan campos obligatorios → se muestra error de validación inline
- 4b. Si el monto es ≤ 0 → se muestra "Debe ser mayor a 0"

**Post-condición:** El ingreso queda registrado y visible en la tabla

---

### CU-ING-03: Eliminar Ingreso

**Actor:** Usuario  
**Pre-condición:** Existe al menos un ingreso  
**Flujo:**

1. El usuario hace clic en "Eliminar" en la fila del ingreso
2. El sistema envía `DELETE /api/ingresos/{id}`
3. El backend elimina el ingreso de `data/ingresos.json`
4. Se actualiza la tabla y las tarjetas de resumen

**Post-condición:** El ingreso ya no aparece en la tabla
