# React Router Template

A modern React Router v7 application with strict code quality standards, static pre-rendering, and pure CSS/SCSS styling.

## 🛠️ Tech Stack

-   **React Router v7** - Full-stack web framework for React
-   **React 19** - UI library with modern features
-   **TypeScript** - Type-safe JavaScript
-   **CSS/SCSS** - Pure CSS and SCSS for styling (no utility frameworks)
-   **Vite** - Fast build tool and dev server

## 🚀 Project Structure

```text
/
├── public/
│   └── favicon.ico
├── app/
│   ├── routes/
│   │   └── home.tsx
│   ├── styles/
│   │   ├── global.css      # Global styles and resets
│   │   └── variables.css   # CSS custom properties
│   ├── welcome/
│   ├── root.tsx            # Root layout component
│   ├── routes.ts           # Route configuration
│   └── app.css             # Main app styles
├── build/                  # Build output (pre-rendered)
└── package.json
```

## 🎨 Styling Design System

This project uses **pure CSS and SCSS** for styling. We do NOT use utility-first CSS frameworks like Tailwind CSS or similar.

### Styling Guidelines

-   **CSS/SCSS Only**: All styles should be written in CSS or SCSS files
-   **Use `rem` Instead of `px`**:
    -   The base font size is set to `10px` on the `html` element for easier calculations
    -   This means `1rem = 10px`, making conversions simple
    -   Always use `rem` units for sizes, spacing, and typography
    -   Example: `16px` → `1.6rem`, `20px` → `2rem`, `32px` → `3.2rem`
    -   Benefits: Better accessibility, easier responsive design, consistent scaling
-   **Component-Level Styles**: Co-locate styles with components when appropriate
-   **No Utility Frameworks**: Avoid Tailwind, Bootstrap, or similar utility-first frameworks
-   **Custom Properties**: Use CSS custom properties (variables) for theming and consistency
-   **Semantic Class Names**: Use meaningful, semantic class names that describe content, not appearance
-   **Mobile-First**: Write mobile-first responsive styles using min-width media queries
-   **Modern CSS**: Leverage modern CSS features like Grid, Flexbox, Container Queries, and CSS Nesting

### CSS Variables

All CSS custom properties are defined in `app/styles/variables.css`:

-   **Colors**: Primary, secondary, accent, text, backgrounds
-   **Spacing**: Consistent spacing scale (0.4rem to 6.4rem)
-   **Typography**: Font sizes from 1.2rem to 3.6rem
-   **Shadows**: Predefined shadow utilities
-   **Transitions**: Standard transition timings
-   **Dark Mode**: Automatic dark mode support via `prefers-color-scheme`

### File Organization

```
app/
├── styles/
│   ├── global.css       # Global styles and resets
│   └── variables.css    # CSS custom properties
└── routes/
    └── example.tsx      # Route with co-located styles
```

## 🏗️ Static Pre-rendering

This project is configured for **static pre-rendering** at build time, which means:

-   All routes are pre-rendered to static HTML during the build process
-   Perfect for hosting on static hosting services (Netlify, Vercel, GitHub Pages, etc.)
-   Excellent SEO and performance out of the box
-   Still supports client-side hydration for interactivity

The pre-rendering is configured in `react-router.config.ts`:

```typescript
export default {
    ssr: true,
    prerender: true,
} satisfies Config;
```

## 🔍 Code Quality & Linting

This project enforces strict code quality standards using ESLint and Prettier.

### ESLint Rules

**TypeScript Rules:**

-   `@typescript-eslint/no-unused-vars`: Error on unused variables (except those prefixed with `_`)
-   `@typescript-eslint/no-explicit-any`: Warn when using `any` type
-   `@typescript-eslint/no-non-null-assertion`: Warn on non-null assertions

**General Rules:**

-   `no-console`: Warn on console usage (except `console.warn` and `console.error`)
-   `no-debugger`: Error on debugger statements
-   `prefer-const`: Enforce `const` for variables that are never reassigned
-   `no-var`: Disallow `var`, use `let` or `const`
-   `eqeqeq`: Require strict equality (`===` and `!==`)
-   `curly`: Require curly braces for all control statements
-   `brace-style`: Enforce one true brace style

**Accessibility Rules (jsx-a11y):**

-   `jsx-a11y/alt-text`: Require alt text on images
-   `jsx-a11y/anchor-is-valid`: Ensure anchors are valid
-   `jsx-a11y/aria-props`: Validate ARIA props
-   `jsx-a11y/aria-role`: Validate ARIA roles
-   `jsx-a11y/role-has-required-aria-props`: Ensure roles have required ARIA props

**React Rules:**

-   `react/react-in-jsx-scope`: Off (not needed in React 17+)
-   `react/prop-types`: Off (using TypeScript for prop validation)
-   `react/jsx-uses-react`: Error on unused React imports
-   `react/jsx-uses-vars`: Error on unused variables in JSX
-   `react/jsx-key`: Require keys in lists
-   `react/no-array-index-key`: Warn against using array index as key
-   `react/jsx-no-duplicate-props`: Error on duplicate props
-   `react/no-children-prop`: Error on children as a prop
-   `react/no-danger-with-children`: Error on dangerous props with children
-   `react/no-deprecated`: Warn on deprecated React APIs
-   `react/no-direct-mutation-state`: Error on direct state mutation

**React Hooks Rules:**

-   `react-hooks/rules-of-hooks`: Enforce hooks rules
-   `react-hooks/exhaustive-deps`: Warn on missing dependencies

### Prettier Configuration

-   **Semi**: Semicolons required
-   **Single Quote**: Use single quotes for strings
-   **Tab Width**: 4 spaces
-   **Trailing Comma**: All (ES5+ compatible)
-   **Print Width**: 100 characters
-   **Arrow Parens**: Avoid parentheses when possible
-   **End of Line**: LF (Unix-style)

### EditorConfig

An `.editorconfig` file is included to ensure consistent coding styles across different editors and IDEs:

-   **Charset**: UTF-8
-   **End of Line**: LF (Unix-style)
-   **Indent Style**: Spaces
-   **Indent Size**: 4 spaces for JS/TS/CSS/SCSS/JSON files, 2 spaces for YAML
-   **Insert Final Newline**: Enabled
-   **Trim Trailing Whitespace**: Enabled (except in Markdown files)

Most modern editors automatically detect and apply EditorConfig settings. If your editor doesn't support it natively, you may need to install a plugin.

### Git Hooks

**Pre-push Hook**: Automatically runs before every `git push`

-   Runs `pnpm run lint` to check for linting errors
-   Runs `pnpm run format:check` to verify code formatting

This ensures that only properly formatted and linted code is pushed to the repository.

To set up git hooks, run:

```bash
pnpm install  # This will automatically run the prepare script
```

## 🧞 Commands

All commands are run from the root of the project, from a terminal:

| Command              | Action                                             |
| :------------------- | :------------------------------------------------- |
| `pnpm install`       | Installs dependencies                              |
| `pnpm dev`           | Starts local dev server at `localhost:5173`        |
| `pnpm build`         | Build and pre-render your production site          |
| `pnpm start`         | Preview your pre-rendered build locally            |
| `pnpm typecheck`     | Run TypeScript type checking                       |
| `pnpm lint`          | Check code for linting errors                      |
| `pnpm lint:fix`      | Fix auto-fixable linting errors                    |
| `pnpm format`        | Format all code with Prettier                      |
| `pnpm format:check`  | Check if code is properly formatted                |

## 🚢 Deployment

This project generates static pre-rendered files that can be deployed to any static hosting service:

### Build Output

After running `pnpm build`, the pre-rendered files will be in the `build/client` directory.

### Deployment Options

-   **Netlify**: Connect your repo and set build command to `pnpm build`
-   **Vercel**: Import your repo and it will auto-detect React Router
-   **GitHub Pages**: Deploy the `build/client` directory
-   **Cloudflare Pages**: Connect repo with `pnpm build` as build command

### Environment Variables

For production deployments, you may need to set:

-   `NODE_ENV=production`
-   Any custom environment variables your app requires

## 📝 Type Safety

This project uses TypeScript with strict mode enabled. React Router v7 provides automatic type generation for routes:

-   Route types are auto-generated in `.react-router/types/`
-   Import types from `./+types/[route-name]` for full type safety
-   Loaders, actions, and components are fully typed

## 👀 Want to learn more?

-   [React Router Documentation](https://reactrouter.com)
-   [React Documentation](https://react.dev)
-   [TypeScript Documentation](https://www.typescriptlang.org)
