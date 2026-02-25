import mongoose, { Schema, model, models } from "mongoose";

const CierreResultadoSchema = new Schema({
  rolId: { type: String, required: true },
  rolNombre: { type: String, required: true },
  categoriaId: { type: String, required: true },
  categoriaNombre: { type: String, required: true },
  cuota: { type: Number, required: true },
  gasto: { type: Number, required: true },
  reserva: { type: Number, default: 0 },
  sobrante: { type: Number, required: true },
}, { _id: false });

const CierreSchema = new Schema({
  userId: { type: String, required: true, index: true },
  fecha: { type: String, required: true },
  periodo: { type: String, required: true },
  resultados: { type: [CierreResultadoSchema], default: [] },
  totalCuota: { type: Number, required: true },
  totalGasto: { type: Number, required: true },
  totalReserva: { type: Number, required: true },
  totalSobrante: { type: Number, required: true },
});

export const CierreModel = models.Cierre || model("Cierre", CierreSchema);
