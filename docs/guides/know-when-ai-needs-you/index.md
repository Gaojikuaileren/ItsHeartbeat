# How to notice that Claude Code or Codex is waiting for you

The built-in notifications of Claude Code and Codex on Windows, what they cover and what they miss, and what a light in the taskbar adds.

Both tools can call you, but a notification is gone after a few seconds. If you miss it, nothing tells you that a session still waits. A light in the taskbar stays until you have answered.

An AI coding session works for a few minutes, stops and asks: may I run this, which of the two do you want? If you do something else meanwhile, it waits. Here is what you can do about it on Windows.

## Claude Code

- **Bell.** Claude Code has a setting for its notifications, `preferredNotifChannel`. Its default value sends desktop notifications in some terminals and [nothing in others](https://code.claude.com/docs/en/terminal-config). For those, put this into `.claude\settings.json` in your user folder:

```json
{ "preferredNotifChannel": "terminal_bell" }
```

- **Hooks.** A [hook](https://code.claude.com/docs/en/hooks) runs a command of yours when something happens. `Notification` with the matcher `permission_prompt` runs when Claude needs an approval, `idle_prompt` when it has been waiting for your next message for a while, and `Stop` at the end of every turn. The [guide to hooks](https://code.claude.com/docs/en/hooks-guide) has an example for Windows that opens a message box.

## Codex

- **notify.** This line in Codex's configuration starts a program of yours when a turn is over. According to the [documentation](https://learn.chatgpt.com/docs/config-file/config-advanced) it covers only the end of a turn, not approvals.
- **tui.notifications** switches on the notifications of Codex in the terminal.
- **The Codex app** has its own switch for notifications in its [settings](https://learn.chatgpt.com/docs/reference/settings).

## What notifications miss

A notification says that something has happened. It does not say how things are now. With one session that is enough. With four of them you have read three notifications, answered two sessions and lost count.

## With ItsHeartbeat

Each session has a [light in the taskbar](https://itsheartbeat.pages.dev/docs/lights/). Yellow means that it waits, and it stays yellow until you answer. Green means that it is done and that you have not looked at it. A click opens the session. There is nothing to set up in Claude or Codex, and both can be used at the same time.
