## logseq-random-note

![GitHub all releases](https://img.shields.io/github/downloads/tankcool/logseq-random-note/total)

Random walk through your Logseq notes.

### Features

* Add tags mode and query mode setting.
* `r n`: random note.
* Support switch random mode in command palette.
  * Random note => page mode
  * Random note => card mode
  * Random note => tags mode
  * Random note => query mode
* Add random step size setting. 
  One show in main area, others show in the right sidebar.
  ps: You can use logseq built in shortcut `cmd + c cmd + c` to clear the right sidebar.

### Development

Requires Node.js 18+ and pnpm.

```bash
pnpm install
pnpm build   # writes dist/index.html and dist/index.js
```

Logseq loads this folder as a developer plugin through `package.json` → `main`
(`dist/index.html`), so run the build before loading it and reload the plugin
(or restart Logseq) after rebuilding. `pnpm dev` rebuilds on change.
