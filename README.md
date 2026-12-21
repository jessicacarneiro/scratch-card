# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.

## Languages

The UI supports `pt-BR` and `en-US`. The locale is detected from the browser preferences (`navigator.languages` / `navigator.language`): any `pt-*` language uses `pt-BR`, any `en-*` language uses `en-US`, and everything else falls back to `en-US`.

All visible copy lives in `src/i18n.js` (provider wrapper: `src/i18n.jsx`). Add or edit translations there, and wrap new components with `useI18n()` to use `t('key', ...args)`.
