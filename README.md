# dsh-shortest-path

Shortest-path delivery plugin for [DeepSeek Harness (DSH)](https://github.com/dsh-market/dsh-market).

It forces the agent to take the shortest execution path and answer in a fixed four-line format:

- 状态：成功 / 失败
- 耗时：本轮任务实际用时
- 结果：关键输出或最终产物路径
- 报错：失败时的原始报错精简版

A sidebar panel shows the active execution rules and output format at a glance.

## Install

- **In the app:** open **Plugins → Add plugin**, type `dsh-shortest-path`, click **Install**, then **Enable now**.
- **From a local directory:** **Plugins → Add plugin** and select this directory, or let your agent run `plugin_manager` → `install_bundle` with the absolute directory path.
- **Command line (`dsh web`):**

  ```sh
  dsh plugin --profile <profile> add dsh-shortest-path
  ```

Requires DSH `>= 0.2.1`. The plugin is a Host + Web-Client bundle (`cordis.patch.yml` inserts one plugin row; `client.js` registers the sidebar panel). No dependencies, no build scripts, no network access.

## Files

| File | Purpose |
|---|---|
| `index.js` | Host plugin: injects the shortest-path execution rules into the agent system prompt |
| `client.js` | Web client: sidebar panel showing the rules and output format |
| `cordis.patch.yml` | Bundle patch inserting the plugin row |
| `locale/en.json`, `locale/zh-CN.json` | Plugin Manager title/description/detail metadata |
| `docs/DETAIL.md` | Plugin detail page content |
| `icon.svg` | Plugin icon |

## License

MIT
