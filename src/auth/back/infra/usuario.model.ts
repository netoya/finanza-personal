import mongoose, { Schema, model, models } from "mongoose";

const UsuarioSchema = new Schema({
  nombre: { type: String, required: true },
  email: { type: String, required: true, unique: true, lowercase: true },
  passwordHash: { type: String, required: true },
  createdAt: { type: String, required: true },
});

export const UsuarioModel = models.Usuario || model("Usuario", UsuarioSchema);
