import mongoose, { Schema, model, models } from "mongoose";

const MovimientoSchema = new Schema({
  userId: { type: String, required: true, index: true },
  fecha: { type: String, required: true },
  rolId: { type: String, required: true },
  rolNombre: { type: String, required: true },
  categoriaId: { type: String, required: true },
  categoriaNombre: { type: String, required: true },
  tipo: { type: String, required: true },
  monto: { type: Number, required: true },
  descripcion: { type: String, required: true },
});

const AsientoSchema = new Schema({
  userId: { type: String, required: true, index: true },
  fecha: { type: String, required: true },
  movimientoId: { type: String, required: true, index: true },
  cuenta: { type: String, required: true },
  debe: { type: Number, required: true },
  haber: { type: Number, required: true },
  descripcion: { type: String, required: true },
});

export const MovimientoModel = models.Movimiento || model("Movimiento", MovimientoSchema);
export const AsientoModel = models.Asiento || model("Asiento", AsientoSchema);
