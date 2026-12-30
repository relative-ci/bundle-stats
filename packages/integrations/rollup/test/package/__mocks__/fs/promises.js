import { vol } from 'memfs';

export const { mkdir, readFile, writeFile } = vol.promises;

export default { mkdir, readFile, writeFile };
