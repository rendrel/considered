<p align="center"><img src="assets/considered-mark.svg" alt="Considered" width="112"></p>

<h1 align="center">Considered</h1>

<p align="center">A web design skill for coding agents.</p>
<p align="center"><a href="https://rendrel.github.io/">Website</a> · <a href="#install">Install</a> · <a href="considered/references/session.md">Project sessions</a></p>

Considered helps a coding agent turn a rough brief into a working website. It guides the agent through clarification, reference research, art direction, implementation and browser review. It runs in your project with your existing agent.

**0.5.0-beta** adds project checkpoints, scoped preferences, follow-up handling and motion evidence for individual interactions. The installer works offline after cloning and installs only the core skill by default.

## Install

Use Git and Node.js 22 or newer. In your project's terminal on macOS or Linux, preview the files Considered will add.

```sh
kit="$(mktemp -d)" &&
git clone --depth 1 https://github.com/rendrel/considered.git "$kit" &&
node "$kit/cli.mjs" install --target codex --dir "$PWD"
```

Check the operations in the preview. In the same shell, apply them.

```sh
node "$kit/cli.mjs" install --target codex --dir "$PWD" --apply
```

Or paste this into your coding agent with your project open.

> Install only the core Considered skill from https://github.com/rendrel/considered in this project. Review the source and run the CLI install preview for Codex. Show me the planned changes before applying them. Preserve existing files and skip optional specialists. Then use Considered to clarify my brief.

For Codex the destination is `.agents/skills/considered`. Other targets are `claude`, `antigravity`, `gemini` and `cursor`. Restart the agent if necessary or point it at the installed `SKILL.md`. Keep the checkout or record its commit with `git -C "$kit" rev-parse HEAD` for removal.

### Updating and removing

An existing skill directory is preserved. To upgrade, back up your edits and move the previous skill folder outside the skills directory before installing again. Earlier manual copies lack the install record. For a managed installation, preview and then apply removal from the same checkout and project.

```sh
node "$kit/cli.mjs" uninstall --target codex --dir "$PWD"
node "$kit/cli.mjs" uninstall --target codex --dir "$PWD" --apply
```

Removal refuses modified or unmanaged folders. Your project files and session history remain in place.

## Try it

> Use Considered to build a website for my ceramics studio. Help visitors choose a class and check the booking path on a phone.

> Keep the approved logo. Make the class schedule easier to scan and verify keyboard navigation.

### Project sessions

Run from a project with no previous session to try the installed CLI.

```sh
CLI="$PWD/.agents/skills/considered/scripts/cli.mjs"
printf '%s\n' '{"type":"start","brief":{"brief":"Design a ceramics class website."}}' | node "$CLI" session start
node "$CLI" session status
```

The [session guide](considered/references/session.md) covers discovery, revisions, evidence and recovery. The agent supplies the browser and implements the design. The CLI checks the recorded evidence and identifies missing steps. Keep `.considered/` and `evidence/` out of public repositories.

### Specialists and tools

Run these from the cloned repository.

```sh
node cli.mjs plan "Build a photography portfolio"
node cli.mjs init --dir /path/to/project
node cli.mjs validate /path/to/project/design.tokens.json
node cli.mjs css /path/to/project/design.tokens.json
node --test
```

The [specialist guide](considered/references/specialists.md) describes roles. Plans and profiles suggest candidates. Only the reviewed `pick-ui-library` specialist can be added by the installer. To include it, use `--skills pick-ui-library` on both the preview and apply commands. Use the same option during removal.

The optional [browser audit](considered/scripts/audit.cjs) requires a separately installed Playwright and browser. See the [review guide](considered/references/release-gate.md) and [security notes](SECURITY.md). The CLI needs no API key.

## License

Rendrel has not selected a license for Considered. Third-party materials retain their own licenses. The bundled optional specialist includes its MIT notice in [reviewed.json](considered/scripts/reviewed.json).

Built by [Rendrel](https://github.com/rendrel).
