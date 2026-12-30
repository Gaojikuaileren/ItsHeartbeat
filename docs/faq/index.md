# Questions and answers

## The basics

### What is ItsHeartbeat?

A small Windows app that shows your Claude and Codex sessions as lights in the taskbar. Blue is working, yellow is waiting for you, green is done, red has failed. A click on a light opens that session. Three small bars show how full the processor, the memory and the graphics memory are.

### Which AI apps does it work with?

With the Claude app and Claude Code, and with Codex, both the app and the version for the terminal. You need at least one of them on the same PC. Other AI apps are not supported.

### How do I tell Claude and Codex apart?

By their place. Claude is always the group on the left and Codex the group on the right, with a gap between them. Colours and signs mean the same in both.

### What does it need?

Windows 11 on a 64-bit Intel or AMD PC.

### Which languages does it support?

All of them, because it has no words of its own. The menu has only icons, and the [icon reference](https://itsheartbeat.pages.dev/docs/icons/) explains them in English. Titles of sessions are shown as Claude or Codex has them.

### Where can I get it?

In the [Microsoft Store](https://apps.microsoft.com/detail/9NJZ8W3N058Q). You pay once, there is no subscription.

## The lights

### I only see an unlit ring. Is something wrong?

No. The ring means that there is no session that works, waits or has just finished. Give Claude or Codex a task, and a blue light appears within a few seconds. To see idle sessions as well, right-click the ring and click the moon.

### It asked me something, but the light is green. Why?

Codex, and Claude Code in a terminal, do not record that they ended with a question, so it looks like any other end. In the Claude app such a session turns yellow. More under [limits](https://itsheartbeat.pages.dev/docs/limits/).

### What if I have a lot of sessions?

The strip keeps its size. The lights get smaller and form more rows. Up to 18 fit, and beyond that the ones that need you least are left out.

### Does it work with several screens?

Yes. The lights are on the taskbar of every screen and work the same on each.

### Does it work if my taskbar hides itself?

Yes. A soft glow at the edge of the screen then shows the most urgent state. See [hidden taskbar](https://itsheartbeat.pages.dev/docs/hidden-taskbar/).

### Can I have the lights without the bars?

Yes. Right-click the strip and click the three lines.

## Safety and privacy

### Does it collect any data?

No. It makes no network connections, has no account, no ads and no telemetry. It reads the state and the titles of your sessions from files on your own PC and shows them to you. See the [privacy policy](https://itsheartbeat.pages.dev/privacy/).

### Does it use my tokens or my login?

No. It never talks to Claude or Codex and does not touch your login. It only reads files that are on your PC anyway.

### Does it change anything in Claude or Codex?

No. It installs no hooks or extensions there and changes no settings and no files.

### What happens when Claude or Codex is updated?

Usually nothing. The files it reads are not made for other programs, though, so a major update can break the lights until ItsHeartbeat is updated. Please [report it](https://github.com/Gaojikuaileren/ItsHeartbeat/issues) if you see that.

### Is it made by Anthropic or OpenAI?

No. ItsHeartbeat is an independent product and is not affiliated with either of them.
