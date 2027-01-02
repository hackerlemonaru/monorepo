# monorepo

## Workspace builds

After `npm ci`, use Rage 1.2+ to build the declared npm workspaces in dependency
order. Packages without a build script, such as the JavaScript faucet, are
skipped; real build failures still fail the command.

```sh
npm run build-all                 # Full workspace build, including browser node
npm run build:workspaces          # Incremental build using successful-build cache
npm run build:workspaces -- --dry-run --jobs 2
```

Dependency, lockfile and shared build-config changes invalidate the affected
cache. Use `--jobs` to bound parallel builds. `npm run build` / `build:core`
