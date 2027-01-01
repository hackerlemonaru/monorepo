# monorepo

## Workspace builds

After `npm ci`, use Rage 1.2+ to build the declared npm workspaces in dependency
order. Packages without a build script, such as the JavaScript faucet, are
skipped; real build failures still fail the command.
