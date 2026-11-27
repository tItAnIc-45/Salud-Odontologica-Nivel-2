import dotenv from "dotenv";
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../..");
dotenv.config({ path: path.join(ROOT, ".env") });
export const DATA_DIR = path.join(ROOT, "data");
export const UPLOADS_DIR = path.join(ROOT, "uploads");
export const DIST_DIR = path.join(ROOT, "client", "dist");
fs.mkdirSync(DATA_DIR, { recursive: true });
fs.mkdirSync(UPLOADS_DIR, { recursive: true });

export const isProd = process.env.NODE_ENV === "production";
export const PORT = Number(process.env.PORT) || 3001;
export const ADMIN_EMAIL = (process.env.ADMIN_EMAIL || "admin@tuplus.pe").toLowerCase();
export const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "CambiaEstaClave2026";
export const ADMIN_NAME = process.env.ADMIN_NAME || "Administrador Tu Plus";
export const TZ = "America/Lima";

// Conexión a MySQL (XAMPP): por defecto usuario "root" sin contraseña.
export const DB = {
  host: process.env.DB_HOST || "127.0.0.1",
  port: Number(process.env.DB_PORT) || 3306,
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "",
  name: process.env.DB_NAME || "tuplus"
};

// Clave para firmar sesiones: se genera sola y se guarda en data/ (no hace falta configurarla).
function loadSecret() {
  if (process.env.JWT_SECRET) return process.env.JWT_SECRET;
  const file = path.join(DATA_DIR, "jwt.secret");
  if (fs.existsSync(file)) return fs.readFileSync(file, "utf8").trim();
  const s = crypto.randomBytes(48).toString("hex");
  fs.writeFileSync(file, s, { mode: 0o600 });
  return s;
}
export const JWT_SECRET = loadSecret();
