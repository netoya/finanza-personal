# Sistema Financiero Personal – Teoría y Ejemplo

## 1. Conceptos Teóricos

Este sistema se basa en principios contables adaptados a finanzas personales.

### Componentes Principales

| Concepto | Definición | Propósito |
|-----------|-----------|-----------|
| Cuota | Límite asignado | Control de uso |
| Gasto | Consumo real | Registro de salida |
| Reserva | Sobrante | Acumulación |
| Cierre | Consolidación | Reporte |

---

### Cuentas Operativas vs Informativas

| Tipo | Característica | Uso |
|------|----------------|----|
| Operativa | Afecta saldo | cuota, gasto, reserva |
| Informativa | No afecta saldo | cierre, reportes |

👉 Las informativas son para análisis  
👉 Las operativas mueven recursos

---

## 2. Flujo Básico

```mermaid
graph TD
A[Cuota] --> B[Gasto]
A --> C[Sobrante]
C --> D[Reserva]
D --> E[Cierre]
```

Etapas:

1. se asigna cuota
2. se gasta
3. sobrante → reserva
4. cierre consolida
5. nuevo periodo

---

## 3. Asientos Ejemplo

### Gasto Parcial

Cuota: 250.000  
Gasto: 150.000  
Reserva: 100.000

```markdown
Gasto .................... 150.000
    Cupo ........................ 150.000
```

```markdown
Reserva .................. 100.000
    Cupo ........................ 100.000
```

👉 cupo final: 0  
👉 reserva acumulada

---

### Cierre Mensual (Informativo)

Reserva acumulada: 400.000

```markdown
Resultado Mensual ......... 400.000
```

👉 informativo  
👉 no afecta saldos

---

## 4. Ejemplo Completo

| Semana | Cuota | Gasto | Reserva |
|---------|-------|--------|----------|
| 1 | 250k | 150k | 100k |
| 2 | 250k | 200k | 50k |
| 3 | 250k | 250k | 0 |
| 4 | 250k | 100k | 150k |

Reservas: 300k

Cierre (informativo):

```markdown
Resultado Mensual ......... 300.000
```

---

## 5. Reglas

1. cuotas se asignan
2. gastos se registran
3. sobrante → reserva
4. cierre es informativo
5. operativas mantienen saldos

---

## 6. Beneficios

✔ control  
✔ trazabilidad  
✔ simplicidad  
✔ análisis  
✔ orden

---

## 7. Uso en Obsidian

Para Obsidian:

- copiar archivo
- guardar .md
- habilitar mermaid (si deseas diagramas)

---

Si querés, también puedo:

✔ versión jurídica  
✔ modelo avanzado  
✔ o plantilla lista para usar

