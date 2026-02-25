# Casos de Uso – Movimientos

## Pantalla

**Ruta:** `/movimientos`  
**Componente:** `src/pages/movimientos.tsx` → `MovimientoPage`

## Descripción

Pantalla para registrar gastos y visualizar los movimientos con sus asientos contables. Es la operativa central del sistema: el usuario realiza una acción simple (registrar gasto) y el sistema genera automáticamente los asientos de partida doble.

## Pre-requisitos

- **Debe existir al menos un rol** con al menos una categoría configurada (con cuota > 0)
- La categoría debe tener **cupo disponible** (cuota - gasto > 0) para aceptar gastos

---

## Casos de Uso

### CU-MOV-01: Listar Movimientos

**Actor:** Usuario  
**Pre-condición:** Ninguna  
**Flujo:**

1. El usuario navega a `/movimientos`
2. El sistema consulta `GET /api/movimientos`
3. Se muestran las tarjetas resumen:
   - Total Gastado
   - Cantidad de Movimientos
4. Se muestra la tabla de movimientos (vista por defecto) con:
   - Fecha, Rol, Categoría, Descripción, Monto

---

### CU-MOV-02: Ver Asientos Contables

**Actor:** Usuario  
**Pre-condición:** Existe al menos un movimiento  
**Flujo:**

1. El usuario hace clic en el tab "Asientos Contables"
2. Se muestra la tabla de asientos con:
   - Fecha, Cuenta, Debe, Haber, Descripción
3. Cada gasto registrado genera 2 asientos:
   - `Gasto - {categoría}` → Debe: monto, Haber: 0
   - `Cupo - {categoría}` → Debe: 0, Haber: monto

**Post-condición:** El usuario puede verificar la partida doble

---

### CU-MOV-03: Registrar Gasto

**Actor:** Usuario  
**Pre-condición:**

- Existe al menos un rol con categorías
- La categoría seleccionada tiene cupo disponible ≥ monto del gasto

**Flujo:**

1. El usuario hace clic en "+ Registrar Gasto"
2. Se abre el modal con el formulario
3. Selecciona un **Rol** del dropdown
4. Se cargan las categorías del rol seleccionado (mostrando cupo disponible)
5. Selecciona una **Categoría**
6. Se muestra un resumen con: Cuota, Gastado, Disponible
7. Completa:
   - **Monto** (obligatorio, > 0)
   - **Descripción** (obligatorio) – Ej: "Pago alquiler febrero"
8. Hace clic en "Registrar Gasto"
9. `POST /api/movimientos` con `{ rolId, categoriaId, monto, descripcion }`
10. El backend ejecuta `RegistrarGastoUseCase`:
    - Valida que el monto no exceda el cupo disponible
    - Crea el movimiento
    - Genera 2 asientos contables (partida doble):
      ```
      Gasto - Alquiler ........... 150.000 (Debe)
          Cupo - Alquiler .............. 150.000 (Haber)
      ```
    - Actualiza `categoria.gasto += monto` en el rol
    - Persiste movimiento, asientos y rol actualizado
11. Se cierra el modal y se actualiza la tabla

**Flujo alternativo:**

- 10a. Monto excede cupo disponible → Error: "Monto excede el cupo disponible. Disponible: X"
- 10b. Rol o categoría no encontrados → Error 400

**Post-condición:**

- El movimiento queda registrado
- Los asientos de partida doble se generaron
- La categoría refleja el gasto actualizado
- El cupo disponible de la categoría disminuyó

---

## Modelo de Asientos

Cada gasto genera exactamente 2 asientos (partida doble):

| Cuenta              | Debe  | Haber |
| ------------------- | ----- | ----- |
| Gasto - {categoría} | monto | 0     |
| Cupo - {categoría}  | 0     | monto |

Esto refleja:

- El **gasto** se reconoce como un débito (consumo)
- El **cupo** se reduce como un crédito (recurso usado)
