import eslint from '@eslint/js';
import tseslint from 'typescript-eslint';
export default tseslint.config({ignores:['src/data.json','dist/**']}, {files:['**/*.{ts,tsx}'], ...tseslint.configs.recommended[0], rules:{'@typescript-eslint/no-unused-expressions':'off'}});
