# Git Workflow & Commit Policy

## Critical Policy: Explicit Authorization Required

1. **NEVER run `git commit` automatically**:
   - Do NOT commit files at the end of a task or subtask unless the user explicitly asks: "commit", "make a commit", "commit these changes", or provides a direct commit instruction.
   
2. **NEVER run `git push` automatically**:
   - Do NOT push code to remote branches (`git push`, `git push origin ...`) unless the user explicitly tells you to push.

3. **Verification Without Committing**:
   - You SHOULD run tests (`npm test`), linter (`npm run lint`), TypeScript checks (`npm run type-check`), and builds (`npm run build`) to ensure code correctness and quality.
   - However, all modified files must remain in the working tree for the user to review.
   - Do NOT touch git staging or commit history without permission.
