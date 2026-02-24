# Sistema Financiero Personal – Modelo por Cuotas, Gastos y Reservas

## Concepto General

Este sistema organiza las finanzas por **roles o categorías**, utilizando tres elementos:

| Elemento | Propósito |
|-----------|-----------|
| cuota | límite asignado |
| gasto | consumo real |
| reserva | sobrante acumulado |

La lógica:

1. Se asigna una cuota al rol
2. Se gasta (total o parcial)
3. El sobrante se convierte en reserva
4. Las reservas se mantienen acumuladas
5. El cierre consolida resultados

---

## Modelo de Flujo

```mermaid
graph TD
A[Cuota] --> B[Gasto]
A --> C[Sobrante]
C --> D[Reserva]
```

- cuota: límite
- gasto: uso
- reserva: ahorro/ sobrante
- cierre: consolidación

---

## Casos de Uso

### Caso 1 – Gasto Parcial

Cuota semanal: 250.000  
Gasto: 150.000  
Sobrante: 100.000

Asientos:

```
Gasto .................... 150.000
    Cupo ........................ 150.000
```

```
Reserva .................. 100.000
    Cupo ........................ 100.000
```

Resultado:

- cupo → 0
- gasto → 150.000
- reserva → 100.000

---

### Caso 2 – Gasto Total

Cuota: 250.000  
Gasto: 250.000  
Sobrante: 0

Asiento:

```
Gasto .................... 250.000
    Cupo ........................ 250.000
```

No hay reserva.

---

### Caso 3 – Gasto Cero

Cuota: 250.000  
Gasto: 0  
Sobrante: 250.000

Asientos:

```
Gasto .................... 0
    Cupo ........................ 0
```

```
Reserva .................. 250.000
    Cupo ........................ 250.000
```

---

## Cierre Mensual

El cierre:

- consolida reservas
- reinicia cuotas
- refleja resultados globales

Ejemplo:

```
Reserva Vivienda ......... 400.000
    Resultado Mensual ........... 400.000
```

---

## Reglas Simples

1. cuota se asigna
2. gasto se registra
3. sobrante → reserva
4. reserva se mantiene
5. maestro consolida

---

## Beneficios

✔ control por categoría  
✔ flexibilidad  
✔ trazabilidad  
✔ ahorro automático  
✔ cierre ordenado

---

## Ejemplo Completo

| Semana | Cuota | Gasto | Reserva |
|---------|-------|--------|----------|
| 1 | 250k | 150k | 100k |
| 2 | 250k | 200k | 50k |
| 3 | 250k | 250k | 0 |
| 4 | 250k | 100k | 150k |

Reservas acumuladas: 300k

---

