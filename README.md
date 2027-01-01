<p align="center"><img src="assets/considered-mark.svg" alt="Considered" width="112"></p>

<h1 align="center">Considered</h1>

<p align="center">A web design skill for coding agents.</p>
<p align="center"><a href="https://rendrel.github.io/">Website</a> · <a href="#install">Install</a> · <a href="considered/references/session.md">Project sessions</a></p>

Considered helps a coding agent turn a rough brief into a working website. It guides the agent through clarification, reference research, art direction, implementation and browser review. It runs in your project with your existing agent.

**0.5.0-beta** adds project checkpoints, scoped preferences, follow-up handling and motion evidence for individual interactions. The installer works offline after cloning and installs only the core skill by default.

## Install

Use Git and Node.js 22 or newer. Open your project and choose the target for your agent.

| Agent | Target | Project folder |
| --- | --- | --- |
| Codex | `codex` | `.agents/skills/considered` |
| Claude Code | `claude` | `.claude/skills/considered` |
| Antigravity | `antigravity` | `.agent/skills/considered` |
| Gemini CLI | `gemini` | `.gemini/skills/considered` |
| Cursor | `cursor` | `.cursor/skills/considered` |

**Ask your agent** to do the setup. Replace `codex` with your target above.

> Install the core Considered skill in this project from https://github.com/rendrel/considered. Check Git and Node.js 22+, review the checkout and tell me its commit. From my project, run node "$kit/cli.mjs" install --target codex --dir "$PWD" with kit set to that checkout. Show the planned files. Wait for my approval before repeating with --apply. Preserve existing files and skip optional specialists.

**Or use the terminal** in your project on macOS or Linux. Change the first line to match your target. This checks out the reviewed 0.5.0-beta runtime and previews the files without installing them.

```sh
target=codex
revision=1181eebd963bde3951fd3600484c67bc668deae5
kit="$(mktemp -d)" &&
git -C "$kit" init -q &&
git -C "$kit" fetch --depth=1 https://github.com/rendrel/considered.git "$revision" &&
git -C "$kit" checkout --detach FETCH_HEAD &&
test "$(git -C "$kit" rev-parse HEAD)" = "$revision" &&
node "$kit/cli.mjs" install --target "$target" --dir "$PWD"
```

Review the checkout and the planned destination. In the same shell, apply the installation.

```sh
test -n "$kit" && test -n "$target" &&
test "$(git -C "$kit" rev-parse HEAD)" = "$revision" &&
node "$kit/cli.mjs" install --target "$target" --dir "$PWD" --apply
```

Only Considered is installed by default. All five CLI destinations were tested in disposable projects on macOS. Automatic discovery in each agent was not independently verified. Restart your agent if needed or point it to `SKILL.md` inside the project folder above. Keep the checkout and target for removal.

### Updating and removing

An existing skill directory is preserved. To upgrade, back up your edits and move the previous skill folder outside the skills directory before installing again. Earlier manual copies lack the install record. For a managed installation, preview and then apply removal from the same checkout and project.

```sh
node "$kit/cli.mjs" uninstall --target "$target" --dir "$PWD"
node "$kit/cli.mjs" uninstall --target "$target" --dir "$PWD" --apply
```

Removal refuses modified or unmanaged folders. Your project files and session history remain in place.

## Try it

> Use Considered to build a website for my ceramics studio. Help visitors choose a class and check the booking path on a phone.

> Keep the approved logo. Make the class schedule easier to scan and verify keyboard navigation.

### Project sessions

Run from a project with no previous session. This example uses Codex. For another agent, substitute its project folder from the table.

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
