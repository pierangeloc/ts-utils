# Tooling built in Effect-TS

Some useful tools, written as needed, written in TypeScript. Mostly used as a way to learn Effect-TS.

It is configured to use Bun as the package manager and runtime.

## Running Code

You can run TypeScript files using Bun and `tsx` via `bunx`.

To execute a file with `tsx`:

```sh
bunx tsx ./path/to/the/file.ts
```

Corresponding tasks are also added to `package.json`.

## Operations

**Building**

To build the package:

```sh
bun run build
```

**Testing**

To test the package:

```sh
bun run test
```

