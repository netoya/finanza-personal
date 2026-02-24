# Proyecto: Sistema Financiero Personal por Cuotas y Reservas

## 1. Descripción del Proyecto

Este proyecto consiste en un sistema de control financiero personal basado en:

- cuotas por rol
- reservas por sobrante
- gastos operativos
- cierres periódicos
- reportes informativos

El objetivo es:

✔ control  
✔ trazabilidad  
✔ flexibilidad  
✔ disciplina financiera

---

## 2. Objetivos

| Objetivo | Descripción |
|-----------|-------------|
| Control | límites por categoría |
| Transparencia | registro claro |
| Ahorro | reservas automáticas |
| Análisis | KPIs y reportes |
| Simplicidad | modelo liviano |

---

## 3. Alcance

### Incluye

- modelo de cuotas
- registro de gastos
- reservas
- cierres
- reportes

### No incluye

- contabilidad fiscal
- impuestos
- integración bancaria (si no se desea)
- complejidad multinivel

---

## 4. Arquitectura

```mermaid
graph TD
A[Plan Maestro] --> B[Cuotas]
B --> C[Planes Secundarios]
C --> D[Gasto]
C --> E[Reserva]
E --> F[Cierre]
```

Componentes:

- Plan Maestro: distribución
- Planes Secundarios: operación
- Cierre: consolidación
- Reportes: análisis

---

## 5. Modelo de Datos

### Entidades

| Entidad | Propósito |
|----------|-----------|
| Cuota | límite |
| Gasto | consumo |
| Reserva | sobrante |
| Cierre | reporte |

### Relaciones

- cuota -> gasto
- gasto -> reserva
- cierre -> reporte

---

## 6. Flujo

1. asignación
2. gasto
3. reserva
4. cierre
5. reporte

---

## 7. Casos de Uso

### Caso 1 – Gasto Parcial

Cuota: 250.000  
Gasto: 150.000  
Reserva: 100.000

Asientos:

```
Gasto ............ 150.000
    Cupo ................ 150.000
```

```
Reserva .......... 100.000
    Cupo ................ 100.000
```

---

### Caso 2 – Gasto Total

Cuota: 250.000  
Gasto: 250.000  
Reserva: 0

```
Gasto ............ 250.000
    Cupo ................ 250.000
```

---

## 8. Cierre (Informativo)

El cierre:

- consolida
- reporta
- no afecta saldos

Ejemplo:

```
Resultado Mensual .... 400.000
```

---

## 9. Beneficios

✔ control  
✔ disciplina  
✔ visibilidad  
✔ ahorro  
✔ análisis

---

## 10. Fases

| Fase | Descripción |
|------|-------------|
| 1 | modelo |
| 2 | prueba |
| 3 | ajuste |
| 4 | operación |

---

## 11. Entregables

- documento
- modelo
- ejemplos
- reportes

---

## 12. Próximos Pasos

✔ implementar  
✔ probar  
✔ ajustar  
✔ documentar

---

Si querés, también puedo:

✔ plan de proyecto detallado  
✔ roadmap  
✔ o modelo de tareas

