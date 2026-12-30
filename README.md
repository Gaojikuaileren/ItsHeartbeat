# ItsHeartbeat

**The status bar for vibe coding.**

ItsHeartbeat is a small Windows app that puts one breathing light per Claude or Codex session into the taskbar, so that you see at once which one is working, which one is waiting for you and which one is done. A click on a light opens that session.

> **[Get it from the Microsoft Store](https://apps.microsoft.com/detail/9NJZ8W3N058Q).** You pay once, there is no subscription.
>
> [Website](https://itsheartbeat.pages.dev/) · [Manual](https://itsheartbeat.pages.dev/docs/) · [Questions and answers](https://itsheartbeat.pages.dev/faq/) · [Report a problem](https://github.com/Gaojikuaileren/ItsHeartbeat/issues)

<img src="docs/og.png" width="720" alt="The lights and bars of ItsHeartbeat in a Windows taskbar">

## What the lights mean

| Light | Meaning |
|---|---|
| Yellow with **!** or **?**, breathing quickly | Waiting for your approval or your answer |
| Green with a check mark | Done, and you have not looked at it yet |
| Small and blue, breathing slowly | Working |
| Red with a cross | Failed (Codex only) |
| Unlit ring | No sessions |

- **Claude is the group on the left, Codex the group on the right.** In each group the light that needs you most is on the outside.
- **Hold the mouse over a light** to see the title of the session and how long it has been in this state. Click it to open the session.
- **The strip always takes up the same space**, on the taskbar of every screen.
- **If your taskbar hides itself**, a soft glow at the edge of the screen shows the most urgent state.

<img src="docs/states.png" width="406" alt="No sessions, then 2, 5, 10 and 11 sessions, on a dark and on a light taskbar">

## Processor, memory, graphics memory

Three bars next to the lights show how full the processor (teal), the memory (violet) and the graphics memory (lime) are. Nearly full is red. Hold the mouse over a bar to see the numbers and the three programs that use the most. A left click on the bars does nothing.

## Icon reference

The app has no words of its own, only icons, so it is the same in every language. A grey background means that something is switched on or chosen.

<img src="docs/menu.png" width="129" alt="The menu, with the sizes open">

<!-- icons:start (written by site/build.mjs) -->

### The menu: right-click the lights or the bars

| Icon | Name | What it does |
|:---:|---|---|
| ![Open](docs/icons/open.png) | **Open** | Opens the session. Only there if you right-click a light |
| ![Mark as seen](docs/icons/seen.png) | **Mark as seen** | The light goes away although you have not opened the session. Only there if the session is not working any more |
| ![Idle sessions](docs/icons/idle.png) | **Idle sessions** | Also shows sessions in which nothing happens, as unlit rings |
| ![Bars](docs/icons/bars.png) | **Bars** | Shows or hides the bars for processor, memory and graphics memory |
| ![Size](docs/icons/size.png) | **Size** | Opens the three sizes below |
| ![Start with Windows](docs/icons/start.png) | **Start with Windows** | Starts ItsHeartbeat when you sign in. Off until you click it |
| ![Quit](docs/icons/quit.png) | **Quit** | Closes ItsHeartbeat |

### Sizes of the lights and the bars

| Icon | Name | What it does |
|:---:|---|---|
| ![Small](docs/icons/small.png) | **Small** | The lights take up 78 pixels |
| ![Medium](docs/icons/medium.png) | **Medium** | 104 pixels, the size at the start |
| ![Large](docs/icons/large.png) | **Large** | 140 pixels |

<!-- icons:end -->

## Good to know

- **You need** Windows 11 and the Claude app, Claude Code or Codex on the same PC.
- **It only reads files** that Claude and Codex keep on your PC. It installs nothing in them, changes nothing and uses none of your tokens. [How it works](https://itsheartbeat.pages.dev/docs/how-it-knows/)
- **A major update of Claude or Codex can break the lights** until ItsHeartbeat is updated, because these files are not made for other programs.
- **Codex, and Claude Code in a terminal, do not record that they ended with a question.** Such a session shows as done. [All limits](https://itsheartbeat.pages.dev/docs/limits/)
- **It sends nothing.** No network connections, no account, no ads, no telemetry. See the [privacy policy](PRIVACY.md).

## Help

Open an [issue](https://github.com/Gaojikuaileren/ItsHeartbeat/issues) or write to [freeketchup@icloud.com](mailto:freeketchup@icloud.com). Please say whether the session is in the Claude app, in Claude Code in a terminal or in Codex, what the light shows and what the session really does. Issues can be read by everyone, so leave out private titles.

---

This repository holds the manual and the [website](https://itsheartbeat.pages.dev/). The source code of the app is not public. ItsHeartbeat is an independent product and is not affiliated with Anthropic or OpenAI. © 2026 GaojiKuaileren, see [LICENSE](LICENSE).
