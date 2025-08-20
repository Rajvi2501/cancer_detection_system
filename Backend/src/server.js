import { createServer } from 'http';
import app from './app.js';
import { env } from './config/index.js';
import { connectDB } from './db/connect.js';
import fs from 'fs';

const server = createServer(app);

(async () => {
  try {
    fs.mkdirSync('uploads', { recursive: true });
    await connectDB(env.mongoUri);
    server.listen(env.port, () => {
      console.log(`🚀 API running on http://localhost:${env.port}`);
    });
  } catch (err) {
    console.error('❌ Failed to start server:', err);
    process.exit(1);
  }
})();
