# Run several AI coding sessions at once without losing track

What helps when three or more Claude and Codex sessions work at the same time: separate folders, clear titles, and one place that shows who waits.

Give each session its own folder and its own task, let them work, and go only to the one that waits. The hard part is to see which one that is.

One session keeps you waiting. Several keep each other busy, as long as they do not get in each other's way.

## Keep them apart

- **One folder per session.** Two sessions that change the same files overwrite each other's work. With Git, a [worktree](https://git-scm.com/docs/git-worktree) gives each session its own copy of the project and its own branch.
- **One task per session.** "Fix the login page" is easy to come back to. "Various things" is not.
- **Watch the PC too.** Several builds and test runs at once fill the memory. If everything gets slow, one session less is faster.

## Go only where you are needed

Looking through all windows again and again takes more time than answering. These are the only moments that need you:

| State | What to do |
|---|---|
| It asks for an approval | Read what it wants to do, then allow or refuse it |
| It asks a question | Answer it. Until then nothing happens there |
| It is done | Look at the result, then give it the next task or close it |
| It works | Leave it alone |

## With ItsHeartbeat

The [lights in the taskbar](https://itsheartbeat.pages.dev/docs/lights/) are this table. Yellow asks, green is done, blue works. The one that needs you most is on the outside, with Claude on the left and Codex on the right, and a click opens it. The [bars](https://itsheartbeat.pages.dev/docs/bars/) next to them show when processor, memory or graphics memory run full, and which programs use the most.
