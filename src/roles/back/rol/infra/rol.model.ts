import mongoose, { Schema, model, models } from "mongoose";

const CategoriaSchema = new Schema({
  nombre: { type: String, required: true },
  cuota: { type: Number, required: true, default: 0 },
  gasto: { type: Number, required: true, default: 0 },
  reserva: { type: Number, required: true, default: 0 },
});

const RolSchema = new Schema({
  userId: { type: String, required: true, index: true },
  nombre: { type: String, required: true },
  categorias: { type: [CategoriaSchema], default: [] },
});

export const RolModel = models.Rol || model("Rol", RolSchema);
