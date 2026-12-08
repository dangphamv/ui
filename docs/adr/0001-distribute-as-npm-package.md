# 1. Distribute as an npm package, not a shadcn registry

- Status: accepted
- Date: 2026-12-08

## Context

shadcn/ui is designed for copy-paste: `npx shadcn add button` copies the source into the app, and the app owns it from then on. That works well for one product. For a design system used by many teams, it means every team ends up with a slightly different Button, and a fix (an a11y bug, a token change) has to be applied N times by hand.

## Decision

Build the components with shadcn's patterns (Radix primitives, Tailwind, `cva`), but ship them as one versioned npm package, `@dangphamv/ui`, released with Changesets and semver.

## Consequences

- Fixes and design changes reach every team through a normal dependency upgrade, and the changelog says what changed.
- Teams can't edit component source directly. Escape hatches: `className` (merged with `tailwind-merge`), `asChild`, exported `buttonVariants`, and token overrides.
- We own backwards compatibility, so breaking changes need a major version and a migration note.
- A shadcn registry can be added later for teams that really need to fork a component.
