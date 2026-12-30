import fs from 'fs';
import path from 'path';

export default fs.readFileSync(path.join(import.meta.dirname, 'dist', 'index.html'), 'utf8');
