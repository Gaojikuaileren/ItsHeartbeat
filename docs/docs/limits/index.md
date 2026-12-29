# What ItsHeartbeat cannot see

An honest list of the cases in which a light is late, shows something else or does not appear at all.

- **Questions at the end of a turn.** Codex, and Claude Code in a terminal, do not record that a turn has ended with a question. Such a session shows as done. In the Claude app it shows as waiting.
- **After an approval in Codex** the light can stay yellow for up to 10 seconds, because Codex writes its log in batches.
- **Approvals of MCP tools in Codex** are not recognised. The session shows as working.
- **At the end of a turn in the Claude app** the light can stay blue for up to 10 seconds, until the app has written whether there is a question.
- **Sessions on other computers** are not shown. ItsHeartbeat reads the files on this PC only.
- **Other AI apps** are not supported. It knows Claude and Codex.
- **Windows 10** is not supported.

Not tested yet: Windows on ARM.
