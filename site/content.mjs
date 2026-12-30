/** Every fact and every page of the site. build.mjs turns this into docs/. */

export const SITE = {
  origin: "https://itsheartbeat.pages.dev",
  name: "ItsHeartbeat",
  tagline: "The status bar for vibe coding.",
  updated: "2026-12-30",
  published: "2026-12-30",

  // One sentence that the pages, the search snippet and llms.txt all share.
  boilerplate:
    "ItsHeartbeat is a small Windows app that puts one breathing light per Claude or Codex session into the taskbar, " +
    "so that you see at once which one is working, which one is waiting for you and which one is done.",

  store: "https://apps.microsoft.com/detail/9NJZ8W3N058Q", // the Microsoft Store address; while it is empty the site says "Coming to the Microsoft Store"
  github: "https://github.com/Gaojikuaileren/ItsHeartbeat",
  email: "freeketchup@icloud.com",
  publisher: "GaojiKuaileren",
  os: "Windows 11",

  googleVerification: "", // the content="…" value Search Console gives for the "HTML tag" method
  indexNowKey: "4c1e7ab05d9f4e6290b3d8f7a2c6e518", // public by design: proves that whoever submits addresses owns the site
};

export const NAV = [
  { label: "Manual", href: "/docs/", section: "docs" },
  { label: "Guides", href: "/guides/", section: "guides" },
  { label: "FAQ", href: "/faq/", section: "faq" },
];

/* The icon reference. It is shown in the manual on the site and in the README on GitHub. */
export const ICONS = [
  ["The menu: right-click the lights or the bars", [
    ["open", "Open", "Opens the session. Only there if you right-click a light"],
    ["seen", "Mark as seen", "The light goes away although you have not opened the session. Only there if the session is not working any more"],
    ["idle", "Idle sessions", "Also shows sessions in which nothing happens, as unlit rings"],
    ["bars", "Bars", "Shows or hides the bars for processor, memory and graphics memory"],
    ["size", "Size", "Opens the three sizes below"],
    ["start", "Start with Windows", "Starts ItsHeartbeat when you sign in. Off until you click it"],
    ["quit", "Quit", "Closes ItsHeartbeat"],
  ]],
  ["Sizes of the lights and the bars", [
    ["small", "Small", "The lights take up 78 pixels"],
    ["medium", "Medium", "104 pixels, the size at the start"],
    ["large", "Large", "140 pixels"],
  ]],
];

/* The four states, in the order in which they need you. [css class, name, text] */
export const STATES = [
  ["wait", "Waiting for you", "It needs your approval or your answer."],
  ["done", "Done", "You have not looked at it yet."],
  ["run", "Working", "It breathes slowly."],
  ["fail", "Failed", "The last turn ended with an error. Codex only."],
];

export const DOCS = [
  {
    slug: "getting-started", title: "Getting started", nav: "Getting started",
    description: "Start ItsHeartbeat, find the lights in the taskbar, open a session with a click and have it start with Windows.",
    body: `
You need Windows 11 and the Claude app, Claude Code or Codex on the same PC.

1. Start ItsHeartbeat. There is no window. The lights appear in the taskbar, left of the icons next to the clock.
2. Give Claude or Codex a task. A small blue light appears and breathes slowly: it is working.
3. When the light turns yellow, that session waits for you. When it turns green, the session is done.
4. Click the light. The session opens in its own app.

If you have no session yet, you see one unlit ring in the middle. That is normal.

![No sessions, then 2, 5, 10 and 11 sessions, on a dark and on a light taskbar](/states.png)

## Start with Windows

Right-click the lights and click ![Start with Windows](/icons/start.png). If it was turned off in the Task Manager, the icon opens the Windows settings for startup apps instead. Turn it on there.

## Close it

Right-click the lights and click ![Quit](/icons/quit.png). The strip disappears, and the taskbar is as it was before.
`,
  },
  {
    slug: "lights", title: "What the lights mean", nav: "The lights",
    description: "The colours of the lights, why Claude is on the left and Codex on the right, in which order they stand, and when a light goes away.",
    body: `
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

![No sessions, then 2, 5, 10 and 11 sessions. In each picture Claude is on the left and Codex on the right](/states.png)

## Which session is it?

Hold the mouse over a light. You see the title of the session as Claude or Codex has it, which app it belongs to, and how long it has been in this state: \`<1m\`, \`3m\`, \`2h\` or \`1d\`.

Click the light to open the session. The lights do not change places while the mouse is over them, so you do not hit the wrong one.

## When a light goes away

- A finished session goes away once you have looked at it, or after 24 hours.
- A question stays yellow until you answer it, even if you have looked at it.
- If you do not want to open a session, right-click its light and click ![Mark as seen](/icons/seen.png).

## Always the same space

The strip takes up the same space with no session and with ten. When there are many, the lights get smaller and form another row. Up to 18 fit, 15 of them in one group. Beyond that, the ones that need you least are left out.

It is on the taskbar of every screen and has no background of its own, so it always has the colour of your taskbar. Three sizes are in the [menu](/docs/icons/).

If animation effects are turned off in Windows, the lights stay steady.
`,
  },
  {
    slug: "bars", title: "Processor, memory and graphics memory", nav: "The bars",
    description: "Three small bars next to the lights show how full the processor, the memory and the graphics memory are, and which programs use the most.",
    body: `
Left of the lights there are three bars, always in this order:

| Bar | Shows |
|---|---|
| Top, teal | Processor |
| Middle, violet | Memory |
| Bottom, lime | Graphics memory |

![The three bars: little used, half used, and one of them nearly full and red. On a dark and on a light taskbar](/bars.png)

The fuller a bar is, the longer it is and the stronger its colour. From 95 % on it is red, whichever it is, until it falls below 90 %.

Hold the mouse over a bar to see the numbers and the three programs that use the most. A left click on the bars does nothing.

## Graphics memory

The bottom bar counts only the memory on the graphics card itself. With several cards it shows the fullest one, and the tip lists them all. Without a card of its own your PC shows two bars. Graphics inside the processor count only if they have 4 GB or more of their own.

## Switch them off

Right-click the strip and click ![Bars](/icons/bars.png).
`,
  },
  {
    slug: "hidden-taskbar", title: "When the taskbar is hidden", nav: "Hidden taskbar",
    description: "If your taskbar hides itself, a soft glow at the edge of the screen shows the most urgent state of your Claude and Codex sessions.",
    body: `
If Windows hides your taskbar automatically, the lights go with it. A soft glow comes up from the edge of the screen in the same place instead.

![The glow in red, yellow, green and blue, on a dark and on a light picture](/glow.png)

It shows only the most urgent state: red if a session has failed, then yellow for waiting, green for done and blue for working. It breathes like the lights.

The glow does not take mouse clicks. It goes away when the taskbar comes back, when there is nothing to show, and while a program fills the whole screen, for example a game or a video.
`,
  },
  {
    slug: "icons", title: "Icon reference", nav: "Icon reference",
    description: "Every icon in the menu of ItsHeartbeat and what it does: open, mark as seen, idle sessions, bars, size, start with Windows and quit.",
    body: `
ItsHeartbeat has no words of its own, so it is the same in every language. Right-click the lights or the bars to open the menu. A grey background means that something is switched on or chosen.

![The menu, with the sizes open](/menu.png)

{{icons}}
`,
  },
  {
    slug: "how-it-knows", title: "How it knows what a session is doing", nav: "How it works",
    description: "ItsHeartbeat reads the files that Claude and Codex keep on your PC. It does not use the network and changes nothing in them.",
    body: `
:::key
ItsHeartbeat only reads files on your PC. It does not talk to Claude or Codex, needs no login and no key, and uses none of your tokens.
:::

Claude and Codex both keep the state of their sessions in files on your PC, because their own windows need it. ItsHeartbeat reads these:

| App | Files | Used for |
|---|---|---|
| Claude Code | \`.claude\\sessions\` in your user folder | Working, waiting or idle |
| Claude app | Its list of sessions and its log | Whether it has a question, whether you have looked at a session, and approvals that the app asks for itself |
| Codex | The databases and session logs in \`.codex\` in your user folder | Working, waiting, done or failed, and which session a subtask belongs to |

The bars come from Windows, from the same counters as in the Task Manager.

ItsHeartbeat changes none of these files and no settings of Claude or Codex. What it stores is written in the [privacy policy](/privacy/).

## After an update of Claude or Codex

These files are not made for other programs. A major update of Claude or Codex can change them, and the lights may then be wrong or stay away until ItsHeartbeat is updated. If you see that, please [report it](https://github.com/Gaojikuaileren/ItsHeartbeat/issues).
`,
  },
  {
    slug: "limits", title: "What ItsHeartbeat cannot see", nav: "Limits",
    description: "An honest list of the cases in which a light is late, shows something else or does not appear at all.",
    body: `
- **Questions at the end of a turn.** Codex, and Claude Code in a terminal, do not record that a turn has ended with a question. Such a session shows as done. In the Claude app it shows as waiting.
- **After an approval in Codex** the light can stay yellow for up to 10 seconds, because Codex writes its log in batches.
- **Approvals of MCP tools in Codex** are not recognised. The session shows as working.
- **At the end of a turn in the Claude app** the light can stay blue for up to 10 seconds, until the app has written whether there is a question.
- **Sessions on other computers** are not shown. ItsHeartbeat reads the files on this PC only.
- **Other AI apps** are not supported. It knows Claude and Codex.
- **Windows 10** is not supported.

Not tested yet: Windows on ARM.
`,
  },
];

export const GUIDES = [
  {
    slug: "know-when-ai-needs-you",
    title: "How to notice that Claude Code or Codex is waiting for you",
    description: "The built-in notifications of Claude Code and Codex on Windows, what they cover and what they miss, and what a light in the taskbar adds.",
    body: `
:::key
Both tools can call you, but a notification is gone after a few seconds. If you miss it, nothing tells you that a session still waits. A light in the taskbar stays until you have answered.
:::

An AI coding session works for a few minutes, stops and asks: may I run this, which of the two do you want? If you do something else meanwhile, it waits. Here is what you can do about it on Windows.

## Claude Code

- **Bell.** Claude Code has a setting for its notifications, \`preferredNotifChannel\`. Its default value sends desktop notifications in some terminals and [nothing in others](https://code.claude.com/docs/en/terminal-config). For those, put this into \`.claude\\settings.json\` in your user folder:

\`\`\`json
{ "preferredNotifChannel": "terminal_bell" }
\`\`\`

- **Hooks.** A [hook](https://code.claude.com/docs/en/hooks) runs a command of yours when something happens. \`Notification\` with the matcher \`permission_prompt\` runs when Claude needs an approval, \`idle_prompt\` when it has been waiting for your next message for a while, and \`Stop\` at the end of every turn. The [guide to hooks](https://code.claude.com/docs/en/hooks-guide) has an example for Windows that opens a message box.

## Codex

- **notify.** This line in Codex's configuration starts a program of yours when a turn is over. According to the [documentation](https://learn.chatgpt.com/docs/config-file/config-advanced) it covers only the end of a turn, not approvals.
- **tui.notifications** switches on the notifications of Codex in the terminal.
- **The Codex app** has its own switch for notifications in its [settings](https://learn.chatgpt.com/docs/reference/settings).

## What notifications miss

A notification says that something has happened. It does not say how things are now. With one session that is enough. With four of them you have read three notifications, answered two sessions and lost count.

## With ItsHeartbeat

Each session has a [light in the taskbar](/docs/lights/). Yellow means that it waits, and it stays yellow until you answer. Green means that it is done and that you have not looked at it. A click opens the session. There is nothing to set up in Claude or Codex, and both can be used at the same time.
`,
  },
  {
    slug: "several-sessions",
    title: "Run several AI coding sessions at once without losing track",
    description: "What helps when three or more Claude and Codex sessions work at the same time: separate folders, clear titles, and one place that shows who waits.",
    body: `
:::key
Give each session its own folder and its own task, let them work, and go only to the one that waits. The hard part is to see which one that is.
:::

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

The [lights in the taskbar](/docs/lights/) are this table. Yellow asks, green is done, blue works. The one that needs you most is on the outside, with Claude on the left and Codex on the right, and a click opens it. The [bars](/docs/bars/) next to them show when processor, memory or graphics memory run full, and which programs use the most.
`,
  },
];

export const FAQ = [
  ["The basics", [
    ["what-is-it", "What is ItsHeartbeat?", `A small Windows app that shows your Claude and Codex sessions as lights in the taskbar. Blue is working, yellow is waiting for you, green is done, red has failed. A click on a light opens that session. Three small bars show how full the processor, the memory and the graphics memory are.`],
    ["which-apps", "Which AI apps does it work with?", `With the Claude app and Claude Code, and with Codex, both the app and the version for the terminal. You need at least one of them on the same PC. Other AI apps are not supported.`],
    ["which-is-which", "How do I tell Claude and Codex apart?", `By their place. Claude is always the group on the left and Codex the group on the right, with a gap between them. Colours and signs mean the same in both.`],
    ["requirements", "What does it need?", `Windows 11 on a 64-bit Intel or AMD PC.`],
    ["languages", "Which languages does it support?", `All of them, because it has no words of its own. The menu has only icons, and the [icon reference](/docs/icons/) explains them in English. Titles of sessions are shown as Claude or Codex has them.`],
    ["where-to-get", "Where can I get it?", `{{store}}`],
  ]],
  ["The lights", [
    ["no-lights", "I only see an unlit ring. Is something wrong?", `No. The ring means that there is no session that works, waits or has just finished. Give Claude or Codex a task, and a blue light appears within a few seconds. To see idle sessions as well, right-click the ring and click the moon.`],
    ["green-question", "It asked me something, but the light is green. Why?", `Codex, and Claude Code in a terminal, do not record that they ended with a question, so it looks like any other end. In the Claude app such a session turns yellow. More under [limits](/docs/limits/).`],
    ["many", "What if I have a lot of sessions?", `The strip keeps its size. The lights get smaller and form more rows. Up to 18 fit, and beyond that the ones that need you least are left out.`],
    ["screens", "Does it work with several screens?", `Yes. The lights are on the taskbar of every screen and work the same on each.`],
    ["hidden", "Does it work if my taskbar hides itself?", `Yes. A soft glow at the edge of the screen then shows the most urgent state. See [hidden taskbar](/docs/hidden-taskbar/).`],
    ["no-bars", "Can I have the lights without the bars?", `Yes. Right-click the strip and click the three lines.`],
  ]],
  ["Safety and privacy", [
    ["data", "Does it collect any data?", `No. It makes no network connections, has no account, no ads and no telemetry. It reads the state and the titles of your sessions from files on your own PC and shows them to you. See the [privacy policy](/privacy/).`],
    ["tokens", "Does it use my tokens or my login?", `No. It never talks to Claude or Codex and does not touch your login. It only reads files that are on your PC anyway.`],
    ["changes", "Does it change anything in Claude or Codex?", `No. It installs no hooks or extensions there and changes no settings and no files.`],
    ["updates", "What happens when Claude or Codex is updated?", `Usually nothing. The files it reads are not made for other programs, though, so a major update can break the lights until ItsHeartbeat is updated. Please [report it](https://github.com/Gaojikuaileren/ItsHeartbeat/issues) if you see that.`],
    ["official", "Is it made by Anthropic or OpenAI?", `No. ItsHeartbeat is an independent product and is not affiliated with either of them.`],
  ]],
];

export const PAGES = [
  {
    path: "privacy/", title: "Privacy policy",
    description: "ItsHeartbeat collects no data about you and makes no network connections. What it reads stays on your PC.",
    body: `
ItsHeartbeat collects no data about you and makes no network connections. There are no accounts, no ads, no analytics and no crash reports. Nothing it reads leaves your PC through it, and nobody else gets it, including the publisher.

## What it reads on your PC

- The files in which the Claude app, Claude Code and Codex keep the state of your sessions: titles, folders, times, summaries of the last answer, logs and lists of what you have opened. Some of these files contain what you and the AI wrote. ItsHeartbeat only looks in them for whether a session is working, waiting for you, done or failed, and for its title.
- From Windows: how much of the processor, the memory and the graphics memory is in use, and the names of the programs that use the most.

It shows this in the taskbar while it runs. It does not write any of it to a file, and it never changes the files of Claude or Codex.

## What it stores

Only your choices in its menu: the size, whether idle sessions and the bars are shown, and whether it starts with Windows. The Microsoft Store version keeps them in its own data folder, and Windows removes them when you uninstall it. The portable version keeps them in \`ItsHeartbeat.ini\` next to the program and, for the start with Windows, in one entry of the registry. Click the rocket to switch that off, and delete the folder to remove the rest.

## Your control

ItsHeartbeat reads only while it is running. Quit it from its menu or uninstall it, and it reads nothing.

## Other companies

If you click a light, the session opens in the Claude app, in a terminal or in Codex. Their own privacy policies apply there. If you get ItsHeartbeat from the Microsoft Store, Microsoft handles the download and the payment under its own privacy policy.

## This website

This website has no analytics, no cookies and no ads. It is hosted by Cloudflare, which handles the technical data needed to deliver a page, such as your IP address.

## Contact

GaojiKuaileren, [freeketchup@icloud.com](mailto:freeketchup@icloud.com), or the [issues page on GitHub](https://github.com/Gaojikuaileren/ItsHeartbeat/issues).

Last changed on 30 December 2026. ItsHeartbeat is an independent product and is not affiliated with Anthropic or OpenAI.
`,
  },
  {
    path: "support/", title: "Support",
    description: "How to get help with ItsHeartbeat, what to write in a report, and who makes it.",
    body: `
Write to [freeketchup@icloud.com](mailto:freeketchup@icloud.com) or open an [issue on GitHub](https://github.com/Gaojikuaileren/ItsHeartbeat/issues).

It helps to know

- which app the session is in: the Claude app, Claude Code in a terminal, or Codex,
- the version of that app,
- what the light shows and what the session really does.

An issue on GitHub can be read by everyone. Leave out titles of sessions and names of projects that are private.

## Who makes it

ItsHeartbeat is published by GaojiKuaileren, as are [BlackCurtain](https://blackcurtain.pages.dev/), which turns monitors black while the PC keeps working, and [DeskDrawer](https://deskdrawer.pages.dev/), a desktop organizer.
`,
  },
];
