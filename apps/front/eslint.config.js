import { fileURLToPath } from 'node:url';
import path from 'node:path';
import custom from 'eslint-config-custom';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export default [
  ...custom,
  {
    files: ['**/*.ts', '**/*.tsx'],
    ignores: ['**/*.js'],
    languageOptions: {
      ecmaVersion: 2020,
      sourceType: 'module',
      parserOptions: {
        project: path.join(__dirname, './tsconfig.json'),
        tsconfigRootDir: __dirname,
      },
    },
  },
];
