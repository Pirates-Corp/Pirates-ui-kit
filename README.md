## Documentation

Component docs, with live examples and props tables, live in [docs/](docs/).
They import the kit through the package name and sit outside `src/`, so they
are never part of the library bundle. `.npmignore` also keeps them out of the
published package.

```sh
npm run dev           # docs dev server with hot reload (same as npm run docs)
npm run docs:build    # static site in dist-docs/
npm run docs:preview  # serve the built site
```

To add an example, create `docs/src/examples/<component>/<Name>.tsx` with a
default export and reference it from the component's page in
`docs/src/pages/` with `<Example file="<component>/<Name>" title="..." />`.
That one file is both the live preview and the code shown under it.

# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react/README.md) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type aware lint rules:

- Configure the top-level `parserOptions` property like this:

```js
export default {
  // other rules...
  parserOptions: {
    ecmaVersion: 'latest',
    sourceType: 'module',
    project: ['./tsconfig.json', './tsconfig.node.json'],
    tsconfigRootDir: __dirname,
  },
}
```

- Replace `plugin:@typescript-eslint/recommended` to `plugin:@typescript-eslint/recommended-type-checked` or `plugin:@typescript-eslint/strict-type-checked`
- Optionally add `plugin:@typescript-eslint/stylistic-type-checked`
- Install [eslint-plugin-react](https://github.com/jsx-eslint/eslint-plugin-react) and add `plugin:react/recommended` & `plugin:react/jsx-runtime` to the `extends` list
