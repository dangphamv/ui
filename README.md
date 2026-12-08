# @dangphamv/ui

A React design language system for product teams. It follows shadcn/ui patterns (Radix primitives, Tailwind CSS v4, `cva` variants) and is shipped as a **versioned npm package**, not as copy-paste code.

- **Docs / Storybook:** https://dangphamv.github.io/ui
- **Changelog:** [CHANGELOG.md](./CHANGELOG.md)

| Component | Highlights |
|---|---|
| `Button` | 6 variants, 4 sizes, `asChild` for links, `loading` that keeps focus, `type="button"` by default |
| `TextInput` | Label, description and error wired with `aria-describedby` / `aria-invalid`, start/end addons, 3 sizes |

## Install

```bash
pnpm add @dangphamv/ui
```

Peer dependencies: `react` and `react-dom` 18.2+ or 19.

### Option A: your app uses Tailwind CSS v4 (recommended)

```css
/* app.css */
@import "tailwindcss";
@import "@dangphamv/ui/theme.css";
```

`theme.css` adds the design tokens and tells Tailwind to scan the package, so only the classes you actually use are generated, in the same layer as your own utilities.

### Option B: no Tailwind

```ts
import "@dangphamv/ui/styles.css";
```

A precompiled stylesheet with the tokens and every class the components use. It has no CSS reset, so it won't restyle the rest of your app.

## Usage

```tsx
import { Button, TextInput } from "@dangphamv/ui";

export function InviteForm() {
  return (
    <form className="grid gap-4">
      <TextInput name="email" type="email" label="Email" required description="Work email only." />
      <Button type="submit">Invite</Button>
    </form>
  );
}
```

Components are marked `"use client"`, so they work in Next.js App Router Server Components without wrappers.

## Theming

Tokens are CSS variables with shadcn/ui names (`--primary`, `--border`, `--ring`, `--radius`…). Override them in your own CSS:

```css
:root {
  --primary: oklch(0.6 0.2 30);
  --radius: 0.25rem;
}
```

Dark mode turns on with a `.dark` class or `data-theme="dark"` on any ancestor.

## Versioning

The package follows [semver](https://semver.org). Releases are automated with [Changesets](https://github.com/changesets/changesets).

| Bump | Examples |
|---|---|
| **major** | Removing or renaming a prop, variant or token; changing a default (e.g. a default size); a DOM change that breaks selectors or tests based on roles |
| **minor** | New component, prop, variant or token; anything backwards compatible |
| **patch** | Bug fixes, a11y fixes that don't change the API, small visual fixes within the design spec |

While the version is `0.x`, minor releases may include breaking changes; these are always called out in the changelog.

## Contributing

```bash
pnpm install
pnpm dev          # Storybook on :6006
pnpm test         # Vitest + Testing Library + axe
pnpm typecheck
pnpm build        # dist/ (ESM + .d.ts + CSS)
pnpm changeset    # describe your change for the next release
```

**Release flow:** a PR with a changeset → merge to `main` → the bot opens a "Version Packages" PR (version bump + CHANGELOG) → merging it publishes to npm with provenance and tags the release.

Design decisions are recorded in [`docs/adr`](./docs/adr).

## License

MIT © Danny Pham
