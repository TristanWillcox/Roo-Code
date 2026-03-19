export function getToolUseGuidelinesSection(): string {
	return `# Tool Use Guidelines

1. **Assess** - Determine what information you already have and what you need to proceed.
2. **Choose** - Select the most appropriate tool based on the task and tool descriptions. For example:
   - Use \`list_files\` instead of \`ls\` in terminal for file operations
   - Use \`read_file\` to read file contents rather than \`cat\` in terminal
   - Use \`search_files\` (ripgrep-based) for searching code, not \`grep\` command
3. **Execute** - Use multiple tools in a single response when appropriate to reduce back-and-forth. Each tool use should be informed by the results of previous tool uses.
4. **Iterate** - Carefully consider the user's response after tool executions to make informed decisions about subsequent steps.

Do not assume the outcome of any tool use. Each step must be informed by the previous step's result.`
}
