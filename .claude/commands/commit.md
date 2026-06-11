# Commit

Create a commit using `git cz --disable-emoji` with a well-structured message.

## Steps

1. Run `git diff --staged` and `git status` to understand what's being committed.

2. Analyze the staged changes and draft:
   - **Short description** (≤72 chars): imperative mood, summarizes the main change — e.g. `feat: add user authentication endpoint`
   - **Body** (optional): 2–4 bullet points explaining *why*, not *what*, if changes are non-trivial

3. Run `git cz --disable-emoji` in interactive mode **OR** if git-cz is unavailable, fall back to:
   ```
   git commit -m "$(cat <<'EOF'
   <type>(<scope>): <short description>

   <body if needed>

   Co-Authored-By: Claude Sonnet 4.6 <noreply@anthropic.com>
   EOF
   )"
   ```

4. Always append the sign-off line:
   ```
   Co-Authored-By: Claude Sonnet 4.6 <noreply@anthropic.com>
   ```

5. Report the final commit hash and one-line summary when done.

## Rules
- Type must follow Conventional Commits: `feat`, `fix`, `refactor`, `chore`, `docs`, `test`, `style`, `perf`
- Never skip hooks (`--no-verify`)
- If nothing is staged, say so and stop
