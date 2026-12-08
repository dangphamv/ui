# 2. Styling: Tailwind CSS v4 classes + CSS variable tokens, two CSS entry points

- Status: accepted
- Date: 2026-12-08

## Context

Components are styled with Tailwind classes. Consumers either already run Tailwind v4 (most shadcn-based apps) or don't use Tailwind at all.

## Decision

- Design tokens are CSS variables with shadcn/ui names, mapped into Tailwind with `@theme inline`. Light and dark values switch on `.dark` or `[data-theme="dark"]`.
- `theme.css`, for Tailwind v4 apps: tokens plus `@source "./"`, so the app's Tailwind scans our compiled JS and generates only the classes in use, in the app's own layers.
- `styles.css`, for apps without Tailwind: precompiled theme and utilities, **without preflight**, so importing it doesn't reset the host app's styles.

## Consequences

- One source of truth for tokens; teams re-theme by overriding variables, not by forking.
- shadcn token names mean apps already on shadcn adopt the kit without renaming.
- `styles.css` contains every class the components use, even unused variants (~10 KB min).
