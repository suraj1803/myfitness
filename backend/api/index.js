import { app } from '../src/app.js';
import { connectDatabase, getDatabaseState } from '../src/config/db.js';

let connectPromise = null;

async function ensureDatabase() {
  if (getDatabaseState() === 'connected') return;
  if (!connectPromise) {
    connectPromise = connectDatabase().catch((error) => {
      connectPromise = null;
      throw error;
    });
  }
  await connectPromise;
}

export default async function handler(req, res) {
  await ensureDatabase();
  return app(req, res);
}
