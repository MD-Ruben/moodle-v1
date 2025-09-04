import { FlatCompat } from '@eslint/eslintrc'
import js from '@eslint/js'
import { dirname } from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)

const compat = new FlatCompat({
  baseDirectory: __dirname,
  recommendedConfig: js.configs.recommended,
  allConfig: js.configs.all
})

const config = [
  {
    ignores: [
      '.next/**',
      'node_modules/**',
      'out/**',
      'build/**',
      'dist/**',
      '.turbo/**',
      '*.config.js'
    ]
  },
  
  // Next.js configuration with compat
  ...compat.extends(
    'next/core-web-vitals',
    'next/typescript'
  ),

  {
    files: ['**/*.{js,jsx,ts,tsx}'],
    rules: {
      // Disable rules that conflict with TypeScript
      'no-unused-vars': 'off',
      '@typescript-eslint/no-unused-vars': ['error', { 
        argsIgnorePattern: '^_',
        varsIgnorePattern: '^_' 
      }],
      
      // Allow console in development
      'no-console': process.env.NODE_ENV === 'production' ? 'error' : 'warn',
      
      // Disable strict rules for faster development
      '@typescript-eslint/no-explicit-any': 'off',
      '@typescript-eslint/ban-ts-comment': 'off',
      
      // React specific rules
      'react-hooks/exhaustive-deps': 'warn',
      'react/no-unescaped-entities': 'off',
      
      // Import rules
      'import/no-anonymous-default-export': 'off'
    }
  }
]

export default config