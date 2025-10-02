# Setup Instructions

This guide will help you set up the React Router project with all the code quality tools configured.

## 📦 Installation

1. **Install dependencies:**

```bash
pnpm install
```

This will install all required dependencies including ESLint, Prettier, Husky, and SASS.

2. **Initialize Git hooks (if not already initialized):**

The `pnpm install` command will automatically run the `prepare` script which sets up Husky git hooks.

If you need to manually initialize Husky:

```bash
pnpm run prepare
```

## ✅ Verify Setup

1. **Check linting:**

```bash
pnpm run lint
```

2. **Check formatting:**

```bash
pnpm run format:check
```

3. **Run the dev server:**

```bash
pnpm dev
```

The app should now be running at `http://localhost:5173`

## 🔧 What's Configured

### Code Quality

-   ✅ **ESLint** - Strict linting with TypeScript, React, and accessibility rules
-   ✅ **Prettier** - Code formatting with 4-space indentation, single quotes
-   ✅ **EditorConfig** - Consistent editor settings
-   ✅ **Husky** - Git hooks for pre-push checks

### Styling

-   ✅ **CSS/SCSS** - Pure CSS with SCSS support (no Tailwind)
-   ✅ **CSS Variables** - Comprehensive design system in `app/styles/variables.css`
-   ✅ **Global Styles** - Reset and base styles in `app/styles/global.css`
-   ✅ **rem-based sizing** - Base font size: 10px (1rem = 10px)

### React Router

-   ✅ **Static Pre-rendering** - Configured in `react-router.config.ts`
-   ✅ **Type-safe Routes** - Automatic route type generation

## 🎯 Next Steps

1. **Development**: Run `pnpm dev` to start developing
2. **Build**: Run `pnpm build` to create a production build with static pre-rendering
3. **Preview**: Run `pnpm start` to preview the production build locally

## 📝 Notes

-   The pre-push git hook will automatically run linting and formatting checks before every push
-   All files use 4-space indentation (configured in Prettier and EditorConfig)
-   CSS uses rem units with 10px base (1rem = 10px for easy calculations)
-   Tailwind CSS has been completely removed from the project

## 🛠️ Troubleshooting

### Git hooks not working

If the pre-push hook doesn't run:

```bash
chmod +x .husky/pre-push
```

### Linting errors

To automatically fix auto-fixable linting errors:

```bash
pnpm run lint:fix
```

### Formatting issues

To automatically format all files:

```bash
pnpm run format
```

## 📚 Additional Resources

-   [React Router Documentation](https://reactrouter.com)
-   [ESLint Configuration](./eslint.config.js)
-   [Prettier Configuration](./.prettierrc)
-   [EditorConfig](./.editorconfig)

