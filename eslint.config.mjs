import stylistic from '@stylistic/eslint-plugin';
import { defineConfig } from 'eslint/config';

export default defineConfig([
  stylistic.configs.customize({
    indent: 2,
    quotes: 'single',
    commaDangle: 'always-multiline',
    braceStyle: '1tbs',
    semi: true,
    quoteProps: 'consistent-as-needed',
  }),
  {
    rules: {
      curly: ['error', 'multi-line', 'consistent'],
    },
  },
]);
