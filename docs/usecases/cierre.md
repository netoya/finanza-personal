# Casos de Uso – Cierre Mensual

## Pantalla

**Ruta:** `/cierre`  
**Componente:** `src/pages/cierre.tsx` → `CierrePage`

## Descripción

Pantalla para ejecutar el cierre mensual y consultar el historial. El cierre consolida los sobrantes (cuota - gasto) de cada categoría como reserva, genera asientos contables de cierre, y reinicia los gastos para el nuevo período.

## Pre-requisitos

- **Debe existir al menos un rol** con categorías configuradas
- Las categorías deben tener **cuota asignada** para que el cierre tenga efecto
- Se recomienda ejecutar el cierre al **final de cada período** (semanal/mensual), después de haber registrado todos los gastos del período

---

## Casos de Uso

### CU-CIE-01: Ver Historial de Cierres

**Actor:** Usuario  
**Pre-condición:** Ninguna  
**Flujo:**

1. El usuario navega a `/cierre`
2. El sistema consulta `GET /api/cierres`
3. Se muestra el historial de cierres anteriores, cada uno con:
   - Período (mes/año)
   - Fecha de ejecución
   - Total Cuota, Total Gasto, Sobrante, Reserva

---

### CU-CIE-02: Ejecutar Cierre Mensual

**Actor:** Usuario  
**Pre-condición:**

- Existen roles con categorías configuradas
- Se han registrado los gastos del período actual

**Flujo:**

1. El usuario hace clic en "🔒 Ejecutar Cierre"
2. Se muestra un diálogo de confirmación
3. El usuario confirma
4. `POST /api/cierres`
5. El backend ejecuta `EjecutarCierreUseCase`:
   - Recorre todos los roles y sus categorías
   - Para cada categoría calcula: `sobrante = cuota - gasto`
   - Si sobrante > 0:
     - Acumula el sobrante en la reserva: `categoria.reserva += sobrante`
     - Genera 2 asientos de cierre:
       ```
       Reserva - Alquiler .......... 100.000 (Debe)
           Cupo - Alquiler .............. 100.000 (Haber)
       ```
   - Reinicia el gasto de cada categoría: `categoria.gasto = 0`
   - Persiste: roles actualizados, asientos, cierre
6. Se muestra el resultado del cierre con:
   - 4 tarjetas: Total Cuota, Total Gasto, Sobrante, Reserva Acumulada
   - Tabla detallada por categoría

**Flujo alternativo:**

- 3a. El usuario cancela → no se ejecuta nada

**Post-condición:**

- Los sobrantes se consolidaron como reservas
- Los gastos de todas las categorías se reiniciaron a 0
- Los asientos de cierre se generaron
- El cierre queda registrado en el historial

---

## Modelo de Asientos de Cierre

Por cada categoría con sobrante > 0 se generan 2 asientos:

| Cuenta                | Debe     | Haber    |
| --------------------- | -------- | -------- |
| Reserva - {categoría} | sobrante | 0        |
| Cupo - {categoría}    | 0        | sobrante |

Esto refleja:

- La **reserva** se reconoce como un ahorro (débito)
- El **cupo** sobrante se cierra (crédito)

---

## Ejemplo Completo de Cierre

### Estado antes del cierre:

| Categoría | Cuota   | Gasto   | Disponible |
| --------- | ------- | ------- | ---------- |
| Alquiler  | 250.000 | 150.000 | 100.000    |
| Super     | 100.000 | 100.000 | 0          |
| Nafta     | 50.000  | 30.000  | 20.000     |

### Resultado del cierre:

- Alquiler: sobrante 100.000 → reserva += 100.000
- Super: sobrante 0 → sin cambio
- Nafta: sobrante 20.000 → reserva += 20.000

### Estado después del cierre:

| Categoría | Cuota   | Gasto | Reserva |
| --------- | ------- | ----- | ------- |
| Alquiler  | 250.000 | 0     | 100.000 |
| Super     | 100.000 | 0     | 0       |
| Nafta     | 50.000  | 0     | 20.000  |

Total reservas acumuladas: **120.000**
