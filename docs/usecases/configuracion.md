# Caso de uso: Configurar Nuevo Período

## Descripción

Al iniciar un nuevo período (mes), el usuario recorre un asistente paso a paso para:

1. Confirmar su ingreso del período, comparando con el anterior
2. Distribuir proporcionalmente las cuotas entre roles
3. Ajustar categoría por categoría, una a la vez
4. Ver un resumen y confirmar la aplicación

## Actores

- Usuario

## Precondiciones

- Existen roles con categorías creadas
- Existen ingresos registrados del período anterior (opcional, el wizard funciona desde cero)

## Flujo principal

### Paso 1: Ingreso

1. El sistema muestra el ingreso total del período anterior
2. El usuario ingresa el monto del nuevo período
3. El sistema muestra la diferencia porcentual (📈 o 📉)
4. El usuario confirma y avanza

### Paso 2: Distribución por roles

1. El sistema calcula cuotas proporcionales:
   - `nueva_cuota_rol = cuota_anterior_rol × (nuevo_ingreso / total_cuotas_anterior)`
2. Se muestra cada rol con su cuota propuesta
3. El usuario puede ajustar manualmente cada uno
4. Se muestra el total asignado vs sin asignar
5. El usuario confirma y avanza

### Paso 3: Ajuste por categoría

1. El sistema calcula cuotas proporcionales internas del rol:
   - `nueva_cuota_cat = cuota_anterior_cat × (nueva_cuota_rol / cuota_anterior_rol)`
2. Se presenta **una categoría a la vez** con:
   - Cuota anterior
   - Proporción dentro del rol
   - Reserva acumulada
   - Nueva cuota propuesta
3. El usuario ajusta y avanza a la siguiente
4. Barra de progreso (3/12, etc.)
5. Al terminar la última, avanza al resumen

### Paso 4: Resumen y confirmación

1. Se muestra todo: ingreso, cada rol con sus categorías, valores anteriores tachados si cambiaron
2. Total asignado vs sin asignar
3. El usuario confirma

## Acciones al confirmar

1. Se crea un nuevo `Ingreso` con los asientos contables correspondientes
2. Se actualiza la `cuota` de cada categoría en cada rol
3. Se generan asientos de distribución para cada cambio de cuota

## API

### GET `/api/configuracion/periodo`

Retorna los datos del período anterior:

```json
{
  "ingresoAnterior": 3000000,
  "totalCuotas": 2800000,
  "roles": [
    {
      "id": "...",
      "nombre": "Vivienda",
      "cuotaTotal": 1400000,
      "proporcion": 0.5,
      "categorias": [...]
    }
  ]
}
```

### POST `/api/configuracion/aplicar`

Aplica la configuración:

```json
{
  "ingreso": {
    "descripcion": "Sueldo marzo",
    "monto": 3200000,
    "fecha": "2026-03-01"
  },
  "roles": [
    {
      "id": "...",
      "categorias": [{ "id": "...", "nuevaCuota": 750000 }]
    }
  ]
}
```

## Navegación

- Acceso desde: Dashboard (acción rápida), Sidebar ("Nuevo Período")
- Ruta: `/configuracion`
- Al confirmar: redirige al Dashboard
