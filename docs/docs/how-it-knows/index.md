# How it knows what a session is doing

ItsHeartbeat reads the files that Claude and Codex keep on your PC. It does not use the network and changes nothing in them.

ItsHeartbeat only reads files on your PC. It does not talk to Claude or Codex, needs no login and no key, and uses none of your tokens.

Claude and Codex both keep the state of their sessions in files on your PC, because their own windows need it. ItsHeartbeat reads these:

| App | Files | Used for |
|---|---|---|
| Claude Code | `.claude\sessions` in your user folder | Working, waiting or idle |
| Claude app | Its list of sessions and its log | Whether it has a question, whether you have looked at a session, and approvals that the app asks for itself |
| Codex | The databases and session logs in `.codex` in your user folder | Working, waiting, done or failed, and which session a subtask belongs to |

The bars come from Windows, from the same counters as in the Task Manager.

ItsHeartbeat changes none of these files and no settings of Claude or Codex. What it stores is written in the [privacy policy](https://itsheartbeat.pages.dev/privacy/).

## After an update of Claude or Codex

These files are not made for other programs. A major update of Claude or Codex can change them, and the lights may then be wrong or stay away until ItsHeartbeat is updated. If you see that, please [report it](https://github.com/Gaojikuaileren/ItsHeartbeat/issues).
