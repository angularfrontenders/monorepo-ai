<!-- nx configuration start-->
<!-- Leave the start & end comments to automatically receive updates. -->

# General Guidelines for working with Nx

- For navigating/exploring the workspace, invoke the `nx-workspace` skill first - it has patterns for querying projects, targets, and dependencies
- When running tasks (for example build, lint, test, e2e, etc.), always prefer running the task through `nx` (i.e. `nx run`, `nx run-many`, `nx affected`) instead of using the underlying tooling directly
- Prefix nx commands with the workspace's package manager (e.g., `pnpm nx build`, `npm exec nx test`) - avoids using globally installed CLI
- You have access to the Nx MCP server and its tools, use them to help the user
- For Nx plugin best practices, check `node_modules/@nx/<plugin>/PLUGIN.md`. Not all plugins have this file - proceed without it if unavailable.
- NEVER guess CLI flags - always check nx_docs or `--help` first when unsure

## Scaffolding & Generators

- For scaffolding tasks (creating apps, libs, project structure, setup), ALWAYS invoke the `nx-generate` skill FIRST before exploring or calling MCP tools

## When to use nx_docs

- USE for: advanced config options, unfamiliar flags, migration guides, plugin configuration, edge cases
- DON'T USE for: basic generator syntax (`nx g @nx/react:app`), standard commands, things you already know
- The `nx-generate` skill handles generator discovery internally - don't call nx_docs just to look up generator syntax

<!-- nx configuration end-->

<!-- codegraph:start -->

# Code Structure & Symbol Resolution (CodeGraph MCP)

- **Workspace vs. Code Navigation**: Use `nx-workspace` and the Nx MCP server for project-level architecture (apps, libs, targets, dependencies), and use the **CodeGraph MCP tools** for granular, symbol-level code navigation.
- **Impact Analysis**: Before modifying existing functions, classes, types, or shared library exports, query the CodeGraph MCP server to inspect symbol definitions, type signatures, and all downstream callers.
- **Refactoring**: Prefer CodeGraph MCP AST-level reference lookups over plain text search (`grep`) when tracing usages or renaming symbols across the monorepo.
- **Subagent Fallback**: If a subagent lacks direct access to MCP tools, run `npx codegraph explore` to inspect symbol relationships.
- **Package Manager**: Always prefix workspace commands with `npm exec` or `npx` (e.g., `npm exec nx affected -t test,lint,build`).

<!-- codegraph:end -->
