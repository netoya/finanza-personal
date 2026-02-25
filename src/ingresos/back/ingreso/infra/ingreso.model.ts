import mongoose, { Schema, model, models } from "mongoose";

const IngresoSchema = new Schema({
  userId: { type: String, required: true, index: true },
  descripcion: { type: String, required: true },
  monto: { type: Number, required: true },
  fecha: { type: String, required: true },
});

export const IngresoModel = models.Ingreso || model("Ingreso", IngresoSchema);
