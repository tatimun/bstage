import Database from 'better-sqlite3';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dbPath = path.join(__dirname, 'database.sqlite');
const db = new Database(dbPath);

const rows = db
  .prepare("SELECT name, json_extract(data, '$.spec.profile.email') AS email FROM entities WHERE kind='User';")
  .all();

console.log('Usuarios encontrados en el catálogo:\n');
for (const r of rows) {
  console.log(`🧍 ${r.name} → ${r.email}`);
}