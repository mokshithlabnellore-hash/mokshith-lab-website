import fs from 'fs';
import path from 'path';

const viteCache = path.join(process.cwd(), 'node_modules', '.vite');

if (fs.existsSync(viteCache)) {
  console.log('Deleting Vite cache at:', viteCache);
  try {
    fs.rmSync(viteCache, { recursive: true, force: true });
    console.log('Vite cache deleted successfully.');
  } catch (e) {
    console.error('Failed to delete Vite cache:', e.message);
    console.log('Try stopping your dev server and deleting it manually.');
  }
} else {
  console.log('Vite cache not found.');
}
