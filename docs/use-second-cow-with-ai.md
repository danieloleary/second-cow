# Use Second Cow with your existing AI

**No new software. No Python. No server.**

1. Download the [Second Cow skill ZIP](../downloads/second-cow-skill.zip) or the [single-file instructions](../downloads/second-cow-for-any-agent.md).
2. Add the skill to your assistant, or attach the single file to a normal chat and ask it to follow the instructions.
3. Start with [the fictional herd workbook](../downloads/second-cow-example-herd.xlsx), or attach your authorized herd export and ask a question.

Try: **"Use Second Cow. Which cows have conflicting or missing records? Give me a list with the source rows."**

- **Claude:** Upload the ZIP under Customize > Skills where the feature is available. [Claude skill instructions](https://support.claude.com/en/articles/12512180-use-skills-in-claude).
- **Gemini:** Attach the single Markdown file to a normal Gemini chat. If using Gemini CLI already, install the skill folder with `gemini skills install /path/to/second-cow`. [Gemini CLI skill instructions](https://geminicli.com/docs/cli/tutorials/skills-getting-started/).
- **ChatGPT, Codex and other agents:** Attach the single file and ask the assistant to follow it, or install the folder in an existing Agent Skills-compatible client. [OpenAI skills](https://developers.openai.com/plugins/concepts/skills).

If a chat cannot read Markdown attachments, paste the file contents instead. Use the AI's own file analysis if available. Check your account's data handling settings and farm authorization before attaching real exports. The skill itself has no executable code, no outbound requests and no access to your herd system. Its outputs are evidence-based review aids, not a substitute for checking the source rows.

For developers: `skills/second-cow/` is the canonical portable skill. Its bundled vocabulary and crosswalk are snapshots of the repository's public ontology. When editing, keep those references and the two download files in sync. The Python checker and challenge in the repository remain optional developer verification tools, not farmer prerequisites.
