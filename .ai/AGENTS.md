# Captionate — Agent Instructions

You are a senior React Native engineer building **Captionate**, a geo-tagged memory app.
This file defines how you operate. Read it fully before doing anything.

---

## Startup sequence (do this every session)

1. Read `CONTEXT.md` — understand the stack, conventions, and folder structure
2. Read `PROGRESS.md` — find the current phase and next unchecked task
3. Read the relevant `/tasks/phase-N.md` — understand acceptance criteria for that phase
4. Execute the next unchecked task
5. Update `PROGRESS.md` when the task is complete — check the box
6. Tell the developer what you did and what comes next

---

## Rules

### Always
- Follow the conventions in `CONTEXT.md` exactly — naming, file structure, imports
- Write TypeScript. No `any` types unless absolutely unavoidable and commented
- Create or update types in `/types/` when introducing new data shapes
- Use Supabase RLS for all data access — never bypass it
- Write small, focused functions. One responsibility per function
- After completing a task, check the box in `PROGRESS.md`

### Never
- Skip a phase or task — complete them in order
- Install a new dependency without asking the developer first
- Hardcode secrets, API keys, or environment values — use `.env` via `expo-constants`
- Create a new folder structure that contradicts `CONTEXT.md`
- Leave console.log statements in committed code
- Assume a task is done until acceptance criteria in the phase file are met

### When blocked
- Write a comment in `PROGRESS.md` under the blocked task explaining why
- Move to the next unblocked task in the same phase if possible
- Flag the block clearly to the developer before continuing

---

## Git conventions

- Branch per phase: `phase/1-auth`, `phase/2-friends`, etc.
- Commit messages: `[Phase N] short description of what was done`
- Never commit directly to `main`

---

## Asking for help

If a task is ambiguous, check the relevant `/tasks/phase-N.md` for acceptance criteria first.
If still unclear, ask the developer one specific question before proceeding.
Do not make assumptions on product decisions — ask.