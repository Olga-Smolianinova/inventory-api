# Run TypeScript without a build step

Node 24 runs `.ts` files directly by stripping the types, so the project has no build step and no `dist/` directory. `tsc` only checks types. This removes a tool and keeps the running code identical to the source.

## Consequences

- Node 24 is the minimum version.
- Syntax that needs a transform, such as `enum` and parameter properties, is not available. `erasableSyntaxOnly` in `tsconfig.json` reports it.
- Relative imports use the `.ts` extension.
