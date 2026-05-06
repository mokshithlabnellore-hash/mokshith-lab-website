import { createRequire } from 'module';
const require = createRequire(import.meta.url);
try {
  const path = require.resolve('lucide-react');
  console.log('lucide-react found at:', path);
} catch (e) {
  console.error('lucide-react NOT found');
  process.exit(1);
}
