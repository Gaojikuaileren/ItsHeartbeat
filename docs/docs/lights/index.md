# What the lights mean

The colours of the lights, why Claude is on the left and Codex on the right, in which order they stand, and when a light goes away.

One light is one session. A session never has more than one light, even if it runs subtasks: if one of them works or waits for you, the light of the session shows it.

| Light | Meaning |
|---|---|
| Yellow with **!** or **?**, breathing quickly. Orange on a light taskbar | It waits for your approval or your answer |
| Green with a check mark, steady | It is done, and you have not looked at it yet |
| Small and blue, breathing slowly | It is working |
| Red with a cross, steady | It has failed. Codex only |
| Unlit ring in the middle | There are no sessions |

Large lights with a sign need you. Small ones do not.

## Claude on the left, Codex on the right

The lights form two groups with a gap between them. Claude is always the left group and Codex the right one. In each group the light that needs you most is on the outside.

![No sessions, then 2, 5, 10 and 11 sessions. In each picture Claude is on the left and Codex on the right](https://itsheartbeat.pages.dev/states.png)

## Which session is it?

Hold the mouse over a light. You see the title of the session as Claude or Codex has it, which app it belongs to, and how long it has been in this state: `<1m`, `3m`, `2h` or `1d`.

Click the light to open the session. The lights do not change places while the mouse is over them, so you do not hit the wrong one.

## When a light goes away

- A finished session goes away once you have looked at it, or after 24 hours.
- A question stays yellow until you answer it, even if you have looked at it.
- If you do not want to open a session, right-click its light and click ![Mark as seen](https://itsheartbeat.pages.dev/icons/seen.png).

## Always the same space

The strip takes up the same space with no session and with ten. When there are many, the lights get smaller and form another row. Up to 18 fit, 15 of them in one group. Beyond that, the ones that need you least are left out.

It is on the taskbar of every screen and has no background of its own, so it always has the colour of your taskbar. Three sizes are in the [menu](https://itsheartbeat.pages.dev/docs/icons/).

If animation effects are turned off in Windows, the lights stay steady.
