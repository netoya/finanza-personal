# Proyecto: Sistema de Contabilidad Personal

## 1. Visión General

Sistema de **control financiero personal** que utiliza principios de **partida doble** adaptados para la gestión de presupuestos por roles de vida.

No es contabilidad empresarial ni fiscal.  
Es **contabilidad en su estado más puro**: contar, asignar, equilibrar y seguir recursos personales.

---

## 2. Filosofía del Sistema

### Problema

> "¿Cuánto me queda realmente?"

La confusión mental al no saber cuánto dinero está disponible, cuánto se ha gastado y cuánto se ha ahorrado en cada área de la vida.

### Solución

Un sistema de **capital interno por rol** donde:

- Cada **rol de vida** (vivienda, pareja, trabajo) tiene su propio plan de cuentas
- El dinero se **asigna**, **ejecuta** y **cierra** de forma independiente por rol
- La **partida doble** garantiza que todo está equilibrado
- Las **reservas** absorben la volatilidad del gasto irregular

### Principio Fundamental

```
Ingreso → Asignación → Ejecución → Cierre
```

Todo siempre balanceado. Sin ramificaciones profundas. Un solo nivel por plan.

---

## 3. Conceptos Clave

### Glosario

| Concepto         | Definición                                                                                   |
| ---------------- | -------------------------------------------------------------------------------------------- |
| **Plan Maestro** | Marco global que distribuye ingresos hacia roles. No cierra períodos. Solo asigna.           |
| **Rol**          | Un ámbito de vida (vivienda, pareja, trabajo). Cada rol es un plan de cuentas independiente. |
| **Categoría**    | Una cuenta dentro de un rol (alquiler, supermercado, nafta). Tiene cuota, gasto y reserva.   |
| **Cuota**        | El límite asignado a una categoría. Es disponibilidad, no gasto.                             |
| **Gasto**        | El consumo real registrado contra una categoría.                                             |
| **Cupo**         | Saldo disponible = cuota - gasto. Se reduce con cada gasto.                                  |
| **Reserva**      | Sobrante acumulado. Se genera al cierre cuando cuota > gasto.                                |
| **Cierre**       | Proceso periódico que consolida sobrantes como reservas y reinicia gastos.                   |
| **Asiento**      | Registro contable de partida doble: un débito y un crédito que siempre balancean.            |
| **Ingreso**      | Fuente de capital que alimenta el sistema.                                                   |

---

## 4. Arquitectura del Sistema

### Modelo Jerárquico

```mermaid
graph TD
    I[Ingresos] --> PM[Plan Maestro]
    PM --> R1[Rol: Vivienda]
    PM --> R2[Rol: Pareja]
    PM --> R3[Rol: Trabajo]
    R1 --> C1[Categoría: Alquiler]
    R1 --> C2[Categoría: Limpieza]
    R2 --> C3[Categoría: Salidas]
    R2 --> C4[Categoría: Regalos]
    R3 --> C5[Categoría: Almuerzo]
    R3 --> C6[Categoría: Transporte]
```

### Flujo de Fondos

```mermaid
graph LR
    A[Ingreso] --> B[Saldo Disponible]
    B --> C[Cuota por Rol]
    C --> D[Fondo Operativo del Rol]
    D --> E[Cupo por Categoría]
    E --> F[Gasto]
    E --> G[Sobrante]
    G --> H[Reserva]
```

### Separación de Responsabilidades

| Nivel            | Responsabilidad          | Cierra período |
| ---------------- | ------------------------ | -------------- |
| **Plan Maestro** | Distribución de ingresos | ❌ No          |
| **Rol**          | Operación y ejecución    | ✅ Sí          |
| **Categoría**    | Detalle de gasto         | ✅ Sí          |

---

## 5. Modelo Contable

### Partida Doble Aplicada

Cada movimiento genera exactamente **2 asientos** que siempre balancean:

```
Cuenta Debe .............. monto
    Cuenta Haber ................ monto
```

### Tipos de Asientos

#### Asiento de Gasto

Cuando se registra un gasto en una categoría:

```
Gasto - {categoría} ........... monto
    Cupo - {categoría} .............. monto
```

| Cuenta              | Debe  | Haber |
| ------------------- | ----- | ----- |
| Gasto - {categoría} | monto | 0     |
| Cupo - {categoría}  | 0     | monto |

> El **gasto** se reconoce como débito (consumo).  
> El **cupo** se reduce como crédito (recurso usado).

#### Asiento de Cierre (Reserva)

Cuando se ejecuta el cierre y hay sobrante:

```
Reserva - {categoría} ......... sobrante
    Cupo - {categoría} .............. sobrante
```

| Cuenta                | Debe     | Haber    |
| --------------------- | -------- | -------- |
| Reserva - {categoría} | sobrante | 0        |
| Cupo - {categoría}    | 0        | sobrante |

> La **reserva** se reconoce como ahorro (débito).  
> El **cupo** sobrante se cierra (crédito).

### Cuentas por Categoría

Cada categoría maneja exactamente 3 cuentas al mismo nivel:

| Cuenta      | Tipo      | Propósito          |
| ----------- | --------- | ------------------ |
| **Cuota**   | Operativa | Límite asignado    |
| **Gasto**   | Operativa | Consumo real       |
| **Reserva** | Operativa | Sobrante acumulado |

> **Regla:** no hay subcuentas. Todo está en un solo nivel dentro de cada rol.

---

## 6. Flujo Operativo

### Ciclo de Vida de un Período

```mermaid
graph TD
    A[1. Registrar Ingresos] --> B[2. Asignar Cuotas a Roles/Categorías]
    B --> C[3. Operar: Registrar Gastos]
    C --> D[4. Ejecutar Cierre]
    D --> E[5. Consolidar Reservas]
    E --> F[6. Reiniciar Gastos]
    F --> A
```

### Paso a Paso

1. **Registrar Ingreso**: Se carga el monto recibido (ej: salario 3.000.000)
2. **Crear Roles**: Se definen los ámbitos de vida (Vivienda, Pareja, Trabajo)
3. **Crear Categorías con Cuota**: Dentro de cada rol se definen categorías con su límite
4. **Registrar Gastos**: Cada gasto se asocia a una categoría, genera asientos de partida doble
5. **Ejecutar Cierre**: El sobrante (cuota - gasto) se acumula como reserva, el gasto se reinicia a 0

### Ejemplo Completo

**Ingreso**: 3.000.000

**Distribución por Rol:**

| Rol      | Cuota     |
| -------- | --------- |
| Vivienda | 1.500.000 |
| Pareja   | 1.000.000 |
| Trabajo  | 500.000   |

**Categorías del Rol Vivienda:**

| Categoría | Cuota   |
| --------- | ------- |
| Alquiler  | 250.000 |
| Limpieza  | 250.000 |
| Servicios | 200.000 |

**Operación semanal (Limpieza):**

| Semana | Cuota   | Gasto   | Sobrante | Reserva Acum. |
| ------ | ------- | ------- | -------- | ------------- |
| 1      | 250.000 | 100.000 | 150.000  | 150.000       |
| 2      | 250.000 | 50.000  | 200.000  | 350.000       |
| 3      | 250.000 | 0       | 250.000  | 600.000       |
| 4      | 250.000 | 200.000 | 50.000   | 650.000       |

**Cierre mensual:**

| Categoría | Cuota   | Gasto   | Sobrante | Reserva |
| --------- | ------- | ------- | -------- | ------- |
| Alquiler  | 250.000 | 150.000 | 100.000  | 100.000 |
| Limpieza  | 250.000 | 350.000 | 0        | 0       |
| Servicios | 200.000 | 180.000 | 20.000   | 20.000  |

> Después del cierre: todos los gastos → 0, reservas acumuladas persisten.

---

## 7. Caso Especial: Gasto Irregular

Cuando un gasto es infrecuente pero alto (ej: compra trimestral de productos de limpieza), el sistema lo absorbe con el mecanismo de reserva:

```mermaid
graph TD
    A[Cupo Semanal: 250k] --> B{¿Gasto parcial?}
    B -->|Sí| C[Sobrante → Reserva]
    C --> D[Reserva crece semana a semana]
    B -->|No| E[Cupo se consume totalmente]
    D --> F{¿Pico de gasto?}
    F -->|Sí| G[Reserva absorbe el pico]
```

**Ejemplo:**

- Cupo semanal: 250.000
- Semanas normales: gasto ~100.000, sobrante ~150.000
- Compra trimestral: 1.250.000
- Reserva acumulada en 12 semanas: ~1.800.000
- Reserva después del pico: ~550.000 ✅

> La reserva convierte **gasto irregular en flujo regular**.

---

## 8. Modelo de Datos

### Entidades

```mermaid
erDiagram
    INGRESO {
        string id PK
        string descripcion
        number monto
        date fecha
    }

    ROL {
        string id PK
        string nombre
        array categorias
    }

    CATEGORIA {
        string id PK
        string nombre
        number cuota
        number gasto
        number reserva
    }

    MOVIMIENTO {
        string id PK
        string rolId FK
        string categoriaId FK
        number monto
        string descripcion
        date fecha
    }

    ASIENTO {
        string id PK
        string movimientoId FK
        string cuenta
        number debe
        number haber
        string descripcion
        date fecha
    }

    CIERRE {
        string id PK
        string periodo
        date fecha
        array detalle
        number totalCuota
        number totalGasto
        number sobrante
        number reserva
    }

    ROL ||--o{ CATEGORIA : "contiene"
    MOVIMIENTO }o--|| ROL : "pertenece a"
    MOVIMIENTO }o--|| CATEGORIA : "impacta"
    MOVIMIENTO ||--o{ ASIENTO : "genera"
    CIERRE ||--o{ ASIENTO : "genera"
```

### Persistencia

Almacenamiento basado en archivos JSON en el directorio `data/`:

| Archivo            | Contenido            |
| ------------------ | -------------------- |
| `ingresos.json`    | Lista de ingresos    |
| `roles.json`       | Roles con categorías |
| `movimientos.json` | Movimientos y gastos |
| `asientos.json`    | Asientos contables   |
| `cierres.json`     | Historial de cierres |

---

## 9. Casos de Uso

### Módulo: Ingresos (`/ingresos`)

| Código    | Caso de Uso      | Descripción                                            |
| --------- | ---------------- | ------------------------------------------------------ |
| CU-ING-01 | Listar Ingresos  | Ver tabla con todos los ingresos y resúmenes           |
| CU-ING-02 | Crear Ingreso    | Registrar un nuevo ingreso (descripción, monto, fecha) |
| CU-ING-03 | Eliminar Ingreso | Eliminar un ingreso existente                          |

### Módulo: Roles (`/roles`, `/roles/{id}`)

| Código    | Caso de Uso         | Descripción                                                  |
| --------- | ------------------- | ------------------------------------------------------------ |
| CU-ROL-01 | Listar Roles        | Ver todos los roles con totales de cuota, gasto, reserva     |
| CU-ROL-02 | Crear Rol           | Crear un nuevo rol (ej: Vivienda, Pareja)                    |
| CU-ROL-03 | Eliminar Rol        | Eliminar rol y todas sus categorías                          |
| CU-ROL-04 | Ver Detalle del Rol | Ver categorías del rol con cuota, gasto, disponible, reserva |
| CU-ROL-05 | Agregar Categoría   | Crear categoría dentro del rol con cuota asignada            |
| CU-ROL-06 | Eliminar Categoría  | Eliminar una categoría de un rol                             |

### Módulo: Movimientos (`/movimientos`)

| Código    | Caso de Uso            | Descripción                                               |
| --------- | ---------------------- | --------------------------------------------------------- |
| CU-MOV-01 | Listar Movimientos     | Ver tabla de gastos registrados con filtros               |
| CU-MOV-02 | Ver Asientos Contables | Ver los asientos de partida doble generados               |
| CU-MOV-03 | Registrar Gasto        | Registrar gasto → genera 2 asientos → actualiza categoría |

### Módulo: Cierre (`/cierre`)

| Código    | Caso de Uso     | Descripción                                       |
| --------- | --------------- | ------------------------------------------------- |
| CU-CIE-01 | Ver Historial   | Ver cierres anteriores con totales                |
| CU-CIE-02 | Ejecutar Cierre | Consolidar sobrantes → reservas, reiniciar gastos |

### Módulo: Dashboard (`/`)

| Código     | Caso de Uso        | Descripción                                                  |
| ---------- | ------------------ | ------------------------------------------------------------ |
| CU-DASH-01 | Resumen Financiero | Ver métricas: ingresos, cuotas, gastos, disponible, reservas |
| CU-DASH-02 | Acceso Rápido      | Navegación directa a cada módulo                             |
| CU-DASH-03 | Ver Detalle de Rol | Navegar al detalle de un rol desde el dashboard              |

---

## 10. APIs

| Método   | Ruta                         | Descripción        |
| -------- | ---------------------------- | ------------------ |
| `GET`    | `/api/ingresos`              | Listar ingresos    |
| `POST`   | `/api/ingresos`              | Crear ingreso      |
| `DELETE` | `/api/ingresos/{id}`         | Eliminar ingreso   |
| `GET`    | `/api/roles`                 | Listar roles       |
| `POST`   | `/api/roles`                 | Crear rol          |
| `GET`    | `/api/roles/{id}`            | Detalle del rol    |
| `DELETE` | `/api/roles/{id}`            | Eliminar rol       |
| `POST`   | `/api/roles/{id}/categorias` | Agregar categoría  |
| `DELETE` | `/api/roles/{id}/categorias` | Eliminar categoría |
| `GET`    | `/api/movimientos`           | Listar movimientos |
| `POST`   | `/api/movimientos`           | Registrar gasto    |
| `GET`    | `/api/cierres`               | Listar cierres     |
| `POST`   | `/api/cierres`               | Ejecutar cierre    |

---

## 11. Stack Tecnológico

| Componente   | Tecnología              |
| ------------ | ----------------------- |
| Framework    | Next.js (App Router)    |
| Lenguaje     | TypeScript              |
| Estilos      | Tailwind CSS            |
| Formularios  | react-hook-form         |
| Tablas       | @tanstack/react-table   |
| Persistencia | Archivos JSON (`data/`) |
| Arquitectura | Clean Architecture      |

### Estructura del Proyecto

```
contabilidad-personal/
├── data/                          # Persistencia JSON
│   ├── ingresos.json
│   ├── roles.json
│   ├── movimientos.json
│   ├── asientos.json
│   └── cierres.json
├── docs/                          # Documentación
│   ├── proyecto.md                # Este documento
│   ├── usecases/                  # Casos de uso por módulo
│   │   ├── ingresos.md
│   │   ├── roles.md
│   │   ├── movimientos.md
│   │   ├── cierre.md
│   │   └── dashboard.md
│   └── ...
├── src/                           # Código fuente
│   ├── ingresos/                  # Módulo de ingresos
│   │   └── back/
│   │       └── ingreso/
│   │           ├── domain/        # Entidad, repositorio
│   │           ├── usecase/       # Casos de uso
│   │           └── infra/         # Repositorio JSON
│   ├── roles/                     # Módulo de roles
│   │   └── back/
│   │       └── rol/
│   │           ├── domain/
│   │           ├── usecase/
│   │           └── infra/
│   ├── movimientos/               # Módulo de movimientos
│   │   └── back/
│   │       └── movimiento/
│   │           ├── domain/
│   │           ├── usecase/
│   │           └── infra/
│   ├── cierre/                    # Módulo de cierre
│   │   └── back/
│   │       └── cierre/
│   │           ├── domain/
│   │           ├── usecase/
│   │           └── infra/
│   └── app/                       # Next.js pages y API routes
│       ├── page.tsx               # Dashboard
│       ├── ingresos/
│       ├── roles/
│       ├── movimientos/
│       ├── cierre/
│       └── api/
└── public/
```

---

## 12. Reglas del Sistema

### Reglas Contables

1. Todo movimiento genera **exactamente 2 asientos** (partida doble)
2. La suma del Debe **siempre** es igual a la suma del Haber
3. Las cuentas operativas (cuota, gasto, reserva) **mantienen saldos**
4. Los cierres son **informativos** en el Plan Maestro pero **operativos** en los planes secundarios

### Reglas de Negocio

1. Un gasto **no puede exceder** el cupo disponible de la categoría
2. Al cierre, el sobrante `(cuota - gasto)` se acumula como **reserva**
3. Al cierre, el gasto de cada categoría se **reinicia a 0**
4. Las reservas **persisten** entre períodos
5. El Plan Maestro **no gestiona** gastos ni reservas directamente
6. Las categorías están al **mismo nivel** (sin subcuentas)
7. Cada rol opera **independientemente** de los demás

---

## 13. Beneficios

- ✔ **Control por categoría**: saber exactamente cuánto se gasta en cada área
- ✔ **Absorción de picos**: las reservas absorben gastos irregulares
- ✔ **Flujo ordenado**: ingreso → asignación → ejecución → cierre
- ✔ **Trazabilidad**: cada peso tiene un origen y un destino registrado
- ✔ **Disciplina sin rigidez**: límites claros con flexibilidad de reserva
- ✔ **Educación financiera**: aprender contabilidad aplicada al día a día
