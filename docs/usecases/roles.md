# Casos de Uso – Roles (Plan de Cuenta)

## Pantallas

**Listado:** `/roles` → `RolPage`  
**Detalle:** `/roles/{id}` → `RolDetallePage`

## Descripción

Los roles son el plan de cuenta del sistema financiero. Cada rol agrupa categorías de gasto. Cada categoría tiene 3 cuentas internas: **cuota** (límite), **gasto** (consumo), **reserva** (sobrante acumulado).

## Pre-requisitos

- Ninguno para crear roles.
- Para que las categorías sean útiles, deben existir **ingresos** que justifiquen los montos asignados como cuota.

---

## Pantalla: Listado de Roles (`/roles`)

### CU-ROL-01: Listar Roles

**Actor:** Usuario  
**Pre-condición:** Ninguna  
**Flujo:**

1. El usuario navega a `/roles`
2. El sistema consulta `GET /api/roles`
3. Se muestra la tabla con:
   - Nombre del rol (link al detalle)
   - Cantidad de categorías
   - Total Cuota (suma de cuotas de sus categorías)
   - Total Gasto
   - Total Reserva

---

### CU-ROL-02: Crear Rol

**Actor:** Usuario  
**Pre-condición:** Ninguna  
**Flujo:**

1. El usuario hace clic en "+ Nuevo Rol"
2. Se abre el modal con el formulario
3. Completa el **Nombre** (obligatorio) – Ej: "Vivienda", "Transporte"
4. Hace clic en "Crear Rol"
5. `POST /api/roles` – se crea con `categorias: []`
6. Se cierra el modal y se actualiza la tabla

**Flujo alternativo:**

- 4a. Nombre vacío → error de validación

**Post-condición:** El rol existe y está listo para recibir categorías

---

### CU-ROL-03: Eliminar Rol

**Actor:** Usuario  
**Pre-condición:** El rol existe  
**Flujo:**

1. El usuario hace clic en "Eliminar" en la fila
2. `DELETE /api/roles/{id}`
3. Se elimina el rol y todas sus categorías

**Post-condición:** El rol ya no existe en el sistema

> ⚠️ **Nota:** Si hay movimientos asociados a categorías de este rol, los movimientos históricos quedan huérfanos pero se mantienen para trazabilidad.

---

## Pantalla: Detalle del Rol (`/roles/{id}`)

### CU-ROL-04: Ver Detalle del Rol

**Actor:** Usuario  
**Pre-condición:** El rol existe  
**Flujo:**

1. El usuario hace clic en el nombre del rol en la tabla
2. El sistema navega a `/roles/{id}`
3. Se consulta `GET /api/roles/{id}`
4. Se muestran 4 tarjetas resumen:
   - Total Cuota
   - Total Gasto
   - Disponible (cuota - gasto)
   - Total Reserva
5. Se muestra la tabla de categorías con:
   - Nombre, Cuota, Gasto, Disponible, Reserva

---

### CU-ROL-05: Agregar Categoría

**Actor:** Usuario  
**Pre-condición:** El rol existe  
**Flujo:**

1. El usuario hace clic en "+ Nueva Categoría"
2. Se abre el modal
3. Completa:
   - **Nombre** (obligatorio) – Ej: "Alquiler", "Supermercado"
   - **Cuota** (obligatorio, > 0) – Ej: 250000
4. Hace clic en "Agregar Categoría"
5. `POST /api/roles/{id}/categorias` – se crea con `gasto: 0, reserva: 0`
6. Se cierra el modal y se actualiza la tabla

**Post-condición:** La categoría existe dentro del rol con cuota asignada, gasto en 0 y reserva en 0

---

### CU-ROL-06: Eliminar Categoría

**Actor:** Usuario  
**Pre-condición:** La categoría existe dentro del rol  
**Flujo:**

1. El usuario hace clic en "Eliminar" en la fila de la categoría
2. `DELETE /api/roles/{id}/categorias` con `{ categoriaId }`
3. Se elimina la categoría del rol

**Post-condición:** La categoría ya no pertenece al rol
