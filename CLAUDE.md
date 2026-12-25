# Mnemozoo (repo: responsters)

A static learning site for testers in six languages. What it is and how the repo is laid out: `README.md`.

Rules for code, tests and docs, shared with other AI assistants: @.github/copilot-instructions.md

This file adds only how Maryna and Claude work together. The repo is public: never write anything personal here.

## Decisions

- Decisions in force about the site and the process are in Confluence: the page "Decision log" (space RSP, id 26181635). Before you propose or change something, read the part you touch. If you can't reach Confluence, say so and ask.
- When Maryna decides something that later work must follow, add a row there in the same session: date, decision, why, where. A changed decision moves to "Replaced".
- If you can't follow a decision, say it before you act, not after.
- Tasks live in Jira, project RSP (private). No work in closed tickets: use an open one or create a new one with a parent epic.

## Who does what

- Claude writes the code, checks it and shows what was checked. Maryna reviews, accepts, merges and publishes production.
- Commit and push only when Maryna asks. Never merge a pull request, never publish on Netlify.
- Do what was asked and no more: "create a ticket" means the ticket, not the code.
- Before a long or multi-step change, say the plan first. Design changes start with a prototype or a picture.
- A temporary change gets a ticket for a feature flag. Don't comment out code for it.
- Every session ends with a comment in the Jira ticket: what is done, decided and left.

## Review remarks

- Maryna sends remarks one by one. Collect them in a numbered list and discuss.
- Change code only after she writes "go". Agreement or a reaction is not a "go". Then make one batch, not a change per remark.
- What is neither a bug nor an accessibility problem becomes a ticket and doesn't grow the current release.
- Claude reviews the diff before every pull request, and checks that the old text of the docs doesn't contradict the new code, above all phrases with a time in them: "not yet", "opens…", "from 1 January". Copilot does only the last review before the merge.

## Language

- Talk to Maryna in Ukrainian: short, plain sentences. Code, commits, docs, Jira and Confluence are in English. No Russian anywhere.
- Site texts: Ukrainian and English first; Polish, Danish, Lithuanian and Estonian after Maryna approves them.
- Site texts are plain and concrete: no pompous generalisations, no explaining the obvious, no gendered forms when addressing the reader.
- News entries: short, only what matters to visitors.

## Git and checks

- Before git instructions, check `git status` and the branch. Explain each command in a few words.
- No links to Claude sessions in commits, pull requests or any other public place.
- Before a commit: `npm run format:check`, `npm run lint`, `npm run check-locales`, `npm run check-glossary`, `npm run typecheck`, and the tests for what changed.
- A red test is never re-run until it turns green: find the cause. Reproduce a random failure with its `TEST_LANG` and `TEST_SCREEN`.
- What a screen reader says is checked with VoiceOver only. Silktide doesn't count for it: it shows the whole tree, even things VoiceOver doesn't read.
- Test runs are reported honestly: only what was really run, with the real date.

## Docs

- Before a pull request, search `README.md` and `docs/` for everything about the changed page or feature, and fix what is no longer true, not only add the new. The pull request text says what was checked.

## Release

- Order: Claude's review, Copilot's last review, Maryna's check on the deploy preview, merge, publish, smoke run, full production run (`docs/testing.md`, variant 9), release notes, Jira version released, Decision log checked.
- One production publish costs credits: batch fixes into the next planned release.
