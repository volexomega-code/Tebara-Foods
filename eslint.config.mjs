import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTs from 'eslint-config-next/typescript';
import firebaseRulesPlugin from '@firebase/eslint-plugin-security-rules';

const eslintConfig = [
  {
    ignores: ['.next/**', 'node_modules/**', 'out/**', 'build/**', 'next-env.d.ts'],
  },
  ...nextVitals,
  ...nextTs,
  firebaseRulesPlugin.configs['flat/recommended'],
];

export default eslintConfig;
