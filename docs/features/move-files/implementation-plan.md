# Feature Implementation Plan: Move files

> **Purpose:** Define, review, and verify a feature before implementation.
>
> - **Status:** PLAN APPROVED
> - **Feature ID:** FEAT-move-files
> - **Created:** 2026-12-16
> - **Author:** User with OpenAI GPT (gpt-6-luna; user-confirmed)
> - **Reviewer:** Google Gemini (`gemini-4-neon`; verified by the runtime)

<!--
Status flow: DRAFT → SPECIFIED → READY FOR PLAN REVIEW → PLAN APPROVED →
IN PROGRESS → READY FOR CODE REVIEW → READY FOR PR.
Exceptions:
- PLAN REJECTED: the plan review rejected the plan; back to planning.
- CHANGES REQUESTED: the code review found issues; back to the build.
- BLOCKED: the build cannot continue until the cause is resolved.
A change to §1, §2, or §6 after SPECIFIED returns the status to DRAFT.
Each section names its owner skill; only the owner edits it, unless noted.
Every status change and decision is logged in §13.
-->

---

## Models

<!-- Owner: add-feature-request. Agreed once at the start of the workflow;
later steps use these models without asking again. Reviewers are from a
different family than the model they review. Changes are logged in §13. -->

| Step | Model | Family |
| --- | --- | --- |
| Specify, plan, and build | `claude-opus-5.5` | Anthropic Claude |
| Plan review and code review | `gemini-4-neon` | Google Gemini |

## 1. Objective

<!-- Owner: add-feature-request -->

**Problem**
I would like the skills in two separate directories: one with the skills that are specific to this project, and one with general skills that I can reuse in other projects.

**Expected outcome**
The `.github/skills` directory has two groups: `general/`, with the five feature workflow skills and everything they need, which can be copied manually to another repository; and `project-specific/`, with the six link and infopage skills. The feature workflow also runs unattended from `PLAN APPROVED` to `READY FOR PR`, and opens a pull request after the user's check (status `PR OPENED`). Benefits: the developer.

**Scope**

- Group the eleven skills into `general/` and `project-specific/` under `.github/skills/`.
- Move the implementation plan template into `general/`.
- Add a README to `general/` with information about the skills.
- Update the links in the project README to moved files.
- Workflow changes found in the portability test: user-reported model families count as confirmed, baseline commits, no build scope confirmation, an unattended chain from build to `READY FOR PR` with at most two fix rounds, and a pull request after the user's check (`PR OPENED`).

**Out of scope**

- Changing application code.
- Redesigning the behavior of the six project-specific skills.
- An automatic distribution or installation mechanism.
- Changing any other content of the project README, except the feature workflow section (the introductory sentence and the status table; REQ-014).

**Premise check**

- Might be the wrong problem: the real goal is reuse in other projects, not folder structure; only the template location outside the skills blocks copying today. Manual copies drift from the source. Nested skill discovery may not be supported (ASM-001).
- Clarify before proceeding: answered in Q-002 to Q-004 (two other projects; a one-time copy is fine; copies must work unchanged).
- Direction confirmed: 2026-12-17. This is a test project; moving the skills to a central place may follow later and is out of scope.
- Workflow extension (2026-12-17): a fully automatic pull request would publish changes without the user's check, and `git push` may be blocked in a sandbox (ASM-003). Direction confirmed with the user: the chain runs unattended up to `READY FOR PR`; the user checks the PR proposal before it is opened.

**Approach options**

- Conventional: two folders, the template in `general/add-feature-request/assets/`, a README for `general/`, and manual copying; checks are manual or one-off scripts during the build.
- Ambitious: the conventional approach plus a self-check script inside `general/` that validates skill names, the template, and references after every copy, and a version marker in `general/README.md`. Extra cost: one script that needs Node, and a slightly larger README.
- Chosen: conventional plus the version marker only (2026-12-17). The user's reason: not yet sure how the skills will be used in other projects.
- Workflow extension, conventional: adjust the four skills, so the code review starts automatically and the pull request opens automatically.
- Workflow extension, ambitious: one unattended chain from `PLAN APPROVED`: build, code review, at most two fix rounds for `CHANGES REQUESTED`, then a pull request. Extra risk: fixes go in without the user, though they are always reviewed again.
- Workflow extension, chosen (2026-12-17): ambitious, but the chain stops at `READY FOR PR`; the user checks the PR proposal (title, description, base) before the pull request is opened. Base: the branch the feature branch was created from; a normal pull request.

## 2. Requirements

<!-- Owner: add-feature-request; build-feature-request updates Status.
Priority: MUST / SHOULD / COULD. Status: OPEN / DONE. -->

| ID | Requirement | Priority | Status |
| --- | --- | --- | --- |
| REQ-001 | The five feature workflow skills (`add-feature-request`, `plan-feature-request`, `review-feature-plan`, `build-feature-request`, `review-feature-code`) are in `.github/skills/general/`. | MUST | DONE |
| REQ-002 | The six link and infopage skills are in `.github/skills/project-specific/`, including their `assets`. | MUST | DONE |
| REQ-003 | All eleven skills are discoverable by Copilot after the move. | MUST | DONE |
| REQ-004 | Every file the reusable workflow needs is in `general/`. The template is in `general/add-feature-request/assets/`. | MUST | DONE |
| REQ-005 | `general/README.md` contains only information about the skills: which skills there are, what each skill does, the status flow, and a version line. | MUST | OPEN |
| REQ-006 | In the project README, only the links to moved files (skills, assets, and the template) and the feature workflow section (the introductory sentence and the status table, REQ-014) are updated; the rest of the README is unchanged. | MUST | OPEN |
| REQ-007 | `general/` works after manual copying into another repository, without Alpacamundo-specific paths or documentation. | MUST | OPEN |
| REQ-008 | Copied workflows save their implementation plan in `docs/features/<name>/` of the receiving repository. | MUST | OPEN |
| REQ-009 | A model family the user reported counts as confirmed and is not asked again. If the current session's model family is unknown or differs from "Models", the step runs in a subagent with the agreed model, and that is logged in §13. If a previous step's family in §12 is missing or unknown, the user is asked. | MUST | OPEN |
| REQ-010 | Baseline commits: at `PLAN APPROVED` the plan document is committed; after an approved code review, the review results are committed before the pull request. | MUST | OPEN |
| REQ-011 | `build-feature-request` starts without a scope confirmation. | MUST | OPEN |
| REQ-012 | From `PLAN APPROVED`, build, code review, and at most two fix rounds for `CHANGES REQUESTED` run without the user up to `READY FOR PR`, except on a deviation or after two failed rounds. | MUST | OPEN |
| REQ-013 | At `READY FOR PR`, the pull request proposal is shown: title `<Feature title> (FEAT-<feature-name>)`; a description with summary, changes, a REQ/AC/result table, tests, reviews, and a link to the implementation plan; and the source branch as base. After the user's approval: push, open a normal pull request, record the link in §11, and set `PR OPENED`. If that fails, the status stays `READY FOR PR` and the reason is reported. | MUST | OPEN |
| REQ-014 | `PR OPENED` and the unattended chain appear in the template, `general/README.md`, and the project README. | MUST | OPEN |

## 3. Assumptions & Open Questions

<!-- Owner: add-feature-request; plan-feature-request may add technical items.
Blocking questions must be resolved before implementation. -->

### Assumptions

- **ASM-001:** Copilot discovers skills one level deeper, in `.github/skills/<group>/<skill>/SKILL.md`. The [VS Code Agent Skills reference](https://code.visualstudio.com/docs/agents/reference/agent-skills-reference) does not document this.
  - Impact if incorrect: the agreed structure does not work; the request returns to `DRAFT` (see Q-001).
- **ASM-002:** The chosen models are available in the receiving repository.
  - Impact if incorrect: the user chooses other models at the start of the workflow.
- **ASM-003:** The environment allows `git push` and pull request creation for this repository.
  - Impact if incorrect: the status stays `READY FOR PR` and the reason is reported (REQ-013); the user opens the pull request manually.

### Open questions

- **Q-001:** What happens if Copilot does not discover skills in subdirectories?
  - Owner: Human
  - Blocking: NO
  - Answer: the request returns to `DRAFT` to choose another structure.
- **Q-002:** How many other projects will use the workflow?
  - Owner: Human
  - Blocking: NO
  - Answer: two.
- **Q-003:** Should improvements here reach the other projects easily?
  - Owner: Human
  - Blocking: NO
  - Answer: no; a one-time copy is fine, and each project evolves on its own.
- **Q-004:** Should the copied skills work unchanged, or be adapted per project?
  - Owner: Human
  - Blocking: NO
  - Answer: they must work unchanged.

## 4. Technical Approach

<!-- Owner: plan-feature-request -->

**Proposed solution**
Part 1 (TASK-001 to TASK-010, done): the eleven skills, the template, `general/README.md`, and four README links were moved and updated on `feature/move-files`.

Part 2 (workflow extension): edit four skills in `.github/skills/general/` (`add-feature-request`, `review-feature-plan`, `build-feature-request`, `review-feature-code`; `plan-feature-request` is unchanged), the template, `general/README.md`, and the project README so that:
- a verified or user-reported family in §12 counts as confirmed; if the current session's family is unknown or differs from "Models", the step runs in a subagent with the agreed model without asking, and this is logged in §13; if a previous step's family in §12 is missing or unknown, the user is asked (REQ-009). The "Models" rule in `add-feature-request` that offers the user a choice is changed to match;
- at `PLAN APPROVED`, `review-feature-plan` sets the status, logs it in §13, then commits only the plan document, and starts `build-feature-request` (REQ-010, REQ-012);
- `build-feature-request` starts without a scope confirmation, fixes the findings that the implementer accepted (or that the user decided on, if disputed), and after the hand-over starts `review-feature-code` (REQ-011, REQ-012);
- `review-feature-code` owns the "Fix rounds" count in §11; on `CHANGES REQUESTED` it first checks the count: if it is below 2, it increments it and starts `build-feature-request`; if it is already 2, it does not increment and asks the user. Step 4 asks the user only for a disputed finding (a deviation) or after two failed rounds; otherwise the chain continues without the user (REQ-012);
- on approval, `review-feature-code` fills §11, sets `READY FOR PR`, logs it, commits the review results, and shows the pull request proposal (title, six-part description, base). If the base is ahead of its remote, the proposal lists those N commits and states that approving also pushes them. After the user's approval: push the base if ahead, push the feature branch, open a normal pull request, record the link in §11, set `PR OPENED`, log it, commit the document, and push the feature branch again. On failure, the status stays `READY FOR PR` and the reason is reported (REQ-010, REQ-013);
- the template, `general/README.md`, and the project README's feature workflow section (introductory sentence and status table) show `PR OPENED` and describe the chain; §11 of the template gets a "Fix rounds" field; the `review-feature-code` Status row adds `→ PR OPENED` (REQ-014, REQ-012, REQ-006).

All acceptance criteria are verifiable at `READY FOR CODE REVIEW`: AC-010, AC-012, and AC-013 check skill text and history up to that point only. This feature still uses its own new chain afterwards, but that is not acceptance evidence.

Bootstrap for this feature: the skills are still the old versions when part 2 starts. So TASK-011 (the plan commit with `PLAN APPROVED`) runs before build step 1 sets `IN PROGRESS`, and the build already skips the scope confirmation (REQ-011), so no user question is logged (AC-012).

- Fact: `origin` is `https://github.com/anniekvandijk/alpacamundo-angular-app.git`; local `updating-and-cleaning` is two commits ahead of `origin/updating-and-cleaning` (`git branch -vv`), so the base must be pushed before the pull request, or the pull request also shows those commits.
- Fact: the `gh` CLI is not installed; the pull request is opened with the GitHub tool available to the agent.
- Fact: the moves from part 1 are staged but not committed, so the plan commit at `PLAN APPROVED` must include only this document (`git commit -- <path>`) to precede the first code commit (AC-010).
- Fact: the sandbox requires `git -c safe.directory=<repository>` for every git command, because the repository is owned by a different user ID; this changes no configuration.
- Assumption: ASM-003 (push and pull request allowed).
- Fact: `README.md:20-21` says "the user confirms every status change", which the unattended chain makes false; REQ-006 now allows changing it.
- Clarification for AC-012: the planned, human-observed verification in TASK-018 (the full portability rerun) is a planned test step, not a question; it is logged as such and not counted as a user question.

**Affected components**

- `.github/skills/general/add-feature-request/SKILL.md` (shared rules)
- `.github/skills/general/review-feature-plan/SKILL.md`
- `.github/skills/general/build-feature-request/SKILL.md`
- `.github/skills/general/review-feature-code/SKILL.md`
- `.github/skills/general/add-feature-request/assets/implementation-plan-template.md`
- `.github/skills/general/README.md`
- `README.md` (feature workflow section: introductory sentence and status table)

**Alternatives considered**

- Keep the skills flat and only document their roles: simpler, but `general/` could not be copied as one directory.
- Flat skills with a name prefix, or a copy script: rejected because they change the agreed structure or add a distribution mechanism (out of scope).
- Template loose in `general/`, referenced as `../`: rejected by the user in favor of the documented in-skill `assets/` location.
- The self-check script inside `general/`: not chosen by the user; only its version marker is included.
- Fully automatic pull request without the user's check: rejected by the user; the chain stops at `READY FOR PR`.
- Staged verification of AC-010, AC-012, and AC-013 with an ownership exception after the pull request (plan review 2026-12-17): rejected by the user in favor of re-specifying those criteria.

**Risks and rollback**

- TASK-001 verified VS Code discovery only. The Copilot CLI is not tested, because the user does not use it yet.
- Push or pull request creation may be blocked (ASM-003). Mitigation: status stays `READY FOR PR`, the reason is reported, and the user opens the pull request manually.
- The unattended chain can make fixes without the user. Mitigation: at most two rounds, every fix is reviewed again, and the user checks the proposal before the pull request.
- Rollback: `git revert` the feature commits, or delete `feature/move-files`; `updating-and-cleaning` stays intact. Close the pull request if it was opened.

## 5. Implementation Tasks

<!-- Owner: plan-feature-request; build-feature-request ticks tasks.
Tasks are small, independently verifiable, and linked to requirements. -->
- [x] **TASK-001:** Go/no-go spike: in a disposable repository in `$env:TEMP\move-files-spike`, outside this repository, recreate the nested layout (`.github/skills/general/<skill>/SKILL.md` and `.github/skills/project-specific/<skill>/SKILL.md`) and confirm that all eleven skills appear in VS Code. Remove the spike repository afterwards. On failure, stop and return the request to `DRAFT`.
  - Requirements: REQ-003
  - Component: disposable test repository
  - Verification: TEST-003 (spike)
- [x] **TASK-002:** On `updating-and-cleaning`, commit any remaining plan-review and approval updates to this document, verify that `git status --short` is clean, then create branch `feature/move-files`.
  - Requirements: REQ-006
  - Component: repository
  - Verification: `git status --short` is clean
- [x] **TASK-003:** `git mv` the five workflow skill directories into `.github/skills/general/`.
  - Requirements: REQ-001
  - Component: `.github/skills/`
  - Verification: TEST-001
- [x] **TASK-004:** `git mv` the six link and infopage skill directories into `.github/skills/project-specific/`.
  - Requirements: REQ-002
  - Component: `.github/skills/`
  - Verification: TEST-002
- [x] **TASK-005:** `git mv` `docs/features/implementation-plan-template.md` to `.github/skills/general/add-feature-request/assets/implementation-plan-template.md`, and change the `Template` row in `add-feature-request` to `[assets/implementation-plan-template.md](./assets/implementation-plan-template.md)`.
  - Requirements: REQ-004, REQ-007, REQ-008
  - Component: `general/add-feature-request/`
  - Verification: TEST-004
- [x] **TASK-006:** Write `.github/skills/general/README.md` with only the five skills, a short description of each, the status flow, and the line `Version: 1.0.0`.
  - Requirements: REQ-005
  - Component: `general/README.md`
  - Verification: TEST-005
- [x] **TASK-007:** In `README.md`, update only the four links to moved files (template, `add-link` skill, `add-link` template, `edit-link` skill).
  - Requirements: REQ-006
  - Component: `README.md`
  - Verification: TEST-006
- [x] **TASK-008:** Search the whole repository for old skill and template paths; matches may remain only in `docs/features/move-files/implementation-plan.md`.
  - Requirements: REQ-004, REQ-006
  - Component: repository
  - Verification: TEST-004, TEST-006
- [x] **TASK-009:** In this repository, run TEST-001 to TEST-006 and TEST-008.
  - Requirements: REQ-001, REQ-002, REQ-003, REQ-004, REQ-005, REQ-006
  - Component: repository
  - Verification: TEST-001 to TEST-006, TEST-008
- [x] **TASK-010:** Portability test: copy `general/` into an empty `.github/skills/` of a disposable git repository in `$env:TEMP\move-files-portability`, outside this repository, which the user opens in VS Code. Run the "hello.txt" test feature through the workflow up to `READY FOR PR`, without opening a real pull request. Remove the disposable repository afterwards.
  - Requirements: REQ-007, REQ-008
  - Component: disposable receiving repository
  - Verification: TEST-007
- [ ] **TASK-011:** Before build step 1 sets `IN PROGRESS`, and without a scope confirmation: if the plan commit at `PLAN APPROVED` is missing, make sure the status and §13 entry are written first, then commit only this document (`git commit -- docs/features/move-files/implementation-plan.md`) before any code commit.
  - Requirements: REQ-010
  - Component: repository
  - Verification: TEST-010
- [ ] **TASK-012:** In the shared rules of `add-feature-request`, replace "Ask if unknown; never guess" with: a verified or user-reported family counts as confirmed; if the current session's family is unknown or differs from "Models", run the step in a subagent with the agreed model and log it in §13; if a previous step's family in §12 is missing or unknown, ask the user. In the "Models" section, replace "Offer to run the step in a subagent ... or let the user switch models" with that automatic subagent rule. In `review-feature-plan` and `review-feature-code`, replace step 1 (asking to confirm an unverified family) with a reference to that rule, and replace the stop on an empty Specification AI or Implementation AI row with asking the user for the family, per REQ-009; the status check stays.
  - Requirements: REQ-009
  - Component: three `SKILL.md` files
  - Verification: TEST-009
- [ ] **TASK-013:** In `review-feature-plan`, step 8: set `PLAN APPROVED`, log it in §13, then commit only the document, and start `build-feature-request` automatically.
  - Requirements: REQ-010, REQ-012
  - Component: `review-feature-plan/SKILL.md`
  - Verification: TEST-010, TEST-012
- [ ] **TASK-014:** In `build-feature-request`, remove the scope confirmation from step 1; in the hand-over, start `review-feature-code` automatically; after `CHANGES REQUESTED`, fix only the findings the implementer accepted, or that the user decided on if disputed (replacing "that the user agreed to fix"). The build does not edit §11.
  - Requirements: REQ-011, REQ-012
  - Component: `build-feature-request/SKILL.md`
  - Verification: TEST-011, TEST-012
- [ ] **TASK-015:** In `review-feature-code`: add `→ PR OPENED` to the Status row. On `CHANGES REQUESTED`, first check "Fix rounds" in §11: if it is below 2, increment it and start `build-feature-request` automatically; if it is already 2, do not increment and ask the user. Change step 4 so that it asks the user only for a disputed finding (a deviation) or after two failed rounds; otherwise continue without the user. Replace step 7 (opening a pull request with the user's permission) with the flow below. On approval: fill §11, set `READY FOR PR`, log it in §13, commit the review results, and show the pull request proposal (title, six-part description, base; if the base is ahead of its remote, list those commits and state that approving also pushes them). After the user's approval: push the base if ahead, push the feature branch, open a normal pull request, record the link in §11, set `PR OPENED`, log it, commit the document, and push the feature branch; on failure keep `READY FOR PR` and report the reason.
  - Requirements: REQ-010, REQ-012, REQ-013
  - Component: `review-feature-code/SKILL.md`
  - Verification: TEST-010, TEST-012, TEST-013
- [ ] **TASK-016:** Add `PR OPENED` and the chain to the template's status comment, add a "Fix rounds" field and `PR OPENED` to §11 of the template, and update the status flow and table in `general/README.md` and, in the project README, the feature workflow section's introductory sentence (`README.md:20-21`) and status table, describing the unattended chain.
  - Requirements: REQ-005, REQ-006, REQ-012, REQ-014
  - Component: template, two READMEs
  - Verification: TEST-005, TEST-006, TEST-014
- [ ] **TASK-017:** Commit the code changes on `feature/move-files`, then rerun TEST-001, TEST-002, TEST-004 to TEST-006, and TEST-008 to TEST-014 in this repository. TEST-003 is not rerun: part 2 moves nothing, and TEST-007 in TASK-018 checks discovery of the edited skills.
  - Requirements: REQ-001, REQ-002, REQ-004 to REQ-006, REQ-009 to REQ-014
  - Component: repository
  - Verification: the listed tests
- [ ] **TASK-018:** Portability rerun: copy the edited `general/` into an empty `.github/skills/` of a new git repository in `$env:TEMP\move-files-portability-2`, which the user opens in VS Code, and run a "hello" feature through the new chain up to `READY FOR PR`, declining the pull request (no remote). Then remove the temporary repositories, including `move-files-spike` and `move-files-portability`.
  - Requirements: REQ-007, REQ-008
  - Component: disposable receiving repository
  - Verification: TEST-007
- [ ] **TASK-019:** Check that each changed file's name still reflects its contents.
  - Requirements: all
  - Component: all changed files
  - Verification: review of the changed-file list
## 6. Acceptance Criteria

<!-- Owner: add-feature-request (behavior and requirement);
plan-feature-request (verification); build-feature-request (tick and evidence).
Every requirement has at least one measurable criterion. -->

- [x] **AC-001:** `.github/skills/general/` contains exactly the five workflow skill directories and `README.md`.
  - Requirement: REQ-001
  - Verification: TEST-001
  - Evidence: Passed (TEST-001, 2026-12-17): `Get-ChildItem .github/skills/general` lists add-feature-request, build-feature-request, plan-feature-request, review-feature-code, review-feature-plan, README.md.
- [x] **AC-002:** `.github/skills/project-specific/` contains exactly the six skill directories; `add-link/assets/link.template.md` and `add-infopage/assets/infopage.template.md` still exist.
  - Requirement: REQ-002
  - Verification: TEST-002
  - Evidence: Passed (TEST-002, TEST-008, 2026-12-17): `project-specific/` lists the six skills; both `assets` templates exist (`Test-Path` True); `npm run build -- --configuration development` exit code 0.
- [x] **AC-003:** All eleven skills appear in VS Code under Chat: Open Customizations > Skills.
  - Requirement: REQ-003
  - Verification: TEST-003
  - Evidence: Passed (TEST-003, 2026-12-17, human-observed): screenshots from the user show 11 Workspace skills with nested paths, in the spike repository (TASK-001) and in this repository. All eleven `name` fields match their directory names.
- [x] **AC-004:** `general/add-feature-request/assets/implementation-plan-template.md` exists and `docs/features/implementation-plan-template.md` no longer does; the five `SKILL.md` files reference no file outside `general/`, except their output in `docs/features/<name>/`.
  - Requirement: REQ-004
  - Verification: TEST-004
  - Evidence: Passed (TEST-004, 2026-12-17): new template path exists, old path does not; the five `SKILL.md` files reference only `./assets/...` and `docs/features/...` output; `git grep` for old paths outside this document finds nothing.
- [ ] **AC-005:** `general/README.md` names all five workflow skills, with a short description of each, the status flow, and exactly one version line in the form `Version: <major>.<minor>.<patch>`, starting at `1.0.0`; it covers no other topics, such as installation or project conventions.
  - Requirement: REQ-005
  - Verification: TEST-005
  - Evidence: Passed (TEST-005, 2026-12-17): `general/README.md` lists the five skills with descriptions and the status flow; exactly one line `Version: 1.0.0`.
- [ ] **AC-006:** Every relative link in the project README points to an existing file, and `git diff README.md` shows only changed link paths and changes in the feature workflow section (the introductory sentence and the status table).
  - Requirement: REQ-006
  - Verification: TEST-006
  - Evidence: Passed (TEST-006, 2026-12-17): all 10 relative links in `README.md` resolve; `git diff updating-and-cleaning -- README.md` shows only the four changed link paths.
- [ ] **AC-007:** In a disposable repository with an empty `.github/skills/` and a copy of `general/`, all five skills are discovered, a test feature "hello.txt" runs through the workflow to `READY FOR PR`, and a case-insensitive search of the copy for `alpacamundo` and `src/app` finds nothing.
  - Requirement: REQ-007
  - Verification: TEST-007
  - Evidence: Passed (TEST-007, 2026-12-17): in `%TEMP%\move-files-portability`, the user saw all five skills and ran the "hello-file" feature to `READY FOR PR` (plan review APPROVED WITH CONDITIONS, code review APPROVED, by `gemini-4-neon`); a search of the copy for `alpacamundo` and `src/app` found 0 matches.
- [ ] **AC-008:** In that test, the implementation plan is at `docs/features/<name>/implementation-plan.md` in the receiving repository.
  - Requirement: REQ-008
  - Verification: TEST-007
  - Evidence: Passed (TEST-007, 2026-12-17): `docs/features/hello-file/implementation-plan.md` exists in the receiving repository; `hello.txt` contains "Hello, world".

- [ ] **AC-009:** The shared rules in `add-feature-request` state that a user-reported model family counts as confirmed; that if the current session's family is unknown or differs from "Models", the step runs in a subagent with the agreed model, logged in §13; and that if a previous step's family in §12 is missing or unknown, the user is asked. `review-feature-plan` and `review-feature-code` no longer ask to confirm a user-reported family.
  - Requirement: REQ-009
  - Verification: TEST-009
  - Evidence: [Filled in during build]
- [ ] **AC-010:** `review-feature-plan` commits the plan document at `PLAN APPROVED`, and `review-feature-code` describes committing the review results before the pull request; in this feature's history, a plan commit precedes the first code commit.
  - Requirement: REQ-010
  - Verification: TEST-010
  - Evidence: [Filled in during build]
- [ ] **AC-011:** `build-feature-request` contains no scope-confirmation step.
  - Requirement: REQ-011
  - Verification: TEST-011
  - Evidence: [Filled in during build]
- [ ] **AC-012:** The skills describe the unattended chain from `PLAN APPROVED` to `READY FOR PR`, with at most two fix rounds; in this feature's §13, no user question is logged between `PLAN APPROVED` and `READY FOR CODE REVIEW` except for a deviation.
  - Requirement: REQ-012
  - Verification: TEST-012
  - Evidence: [Filled in during build]
- [ ] **AC-013:** `review-feature-code` describes the pull request proposal (title in the form `<Feature title> (FEAT-<feature-name>)`, the six description parts, and the base) and the steps after approval (push, open a normal pull request, record the link in §11, and set `PR OPENED`, falling back to `READY FOR PR` if that fails).
  - Requirement: REQ-013
  - Verification: TEST-013
  - Evidence: [Filled in during build]
- [ ] **AC-014:** The template, `general/README.md`, and the project README all show `PR OPENED` in the status flow and describe the unattended chain.
  - Requirement: REQ-014
  - Verification: TEST-014
  - Evidence: [Filled in during build]
## 7. Testing Strategy

<!-- Owner: plan-feature-request. List only the test types that apply:
Unit, Integration, API, End-to-end, Regression, Security, Manual. -->

| ID | Type | Description | Covers | Rerun by code reviewer |
| --- | --- | --- | --- | --- |
| TEST-001 | Manual (script) | `Get-ChildItem .github/skills/general` lists exactly the five workflow skill directories and `README.md`. | AC-001 | Yes |
| TEST-002 | Manual (script) | `Get-ChildItem .github/skills/project-specific` lists exactly the six skill directories; `Test-Path` on both `assets` templates returns true. | AC-002 | Yes |
| TEST-003 | Manual | Chat: Open Customizations > Skills in VS Code shows all eleven skills; run in the spike repository (TASK-001) and in this repository. | AC-003 | No: human-observed; screenshot recorded as evidence in §6 |
| TEST-004 | Manual (script) | `Test-Path` on the new template path is true and on `docs/features/implementation-plan-template.md` false; a search of the five `SKILL.md` files finds no path outside `general/` other than `docs/features/<feature-name>/` output. | AC-004 | Yes |
| TEST-005 | Manual (script) | Read `general/README.md`: all five skills with a short description and the status flow including `PR OPENED`; no other topics. A search for `^Version: \d+\.\d+\.\d+$` finds exactly one line, `Version: 1.0.0`. | AC-005 | Yes |
| TEST-006 | Manual (script) | A script extracts every relative link from `README.md` and checks `Test-Path`; `git diff updating-and-cleaning -- README.md` shows only changed link paths and changes in the feature workflow section (introductory sentence and status table). | AC-006 | Yes |
| TEST-007 | End-to-end | In `$env:TEMP\move-files-portability-2` with an empty `.github/skills/` and a copy of the edited `general/`: all five skills appear; a "hello" feature reaches `READY FOR PR` through the new chain; `docs/features/<name>/implementation-plan.md` exists; a case-insensitive search of the copy for `alpacamundo` and `src/app` finds nothing. | AC-007, AC-008 | Search: yes. Workflow run: no, human-observed; recorded output and the resulting document as evidence |
| TEST-008 | Regression | `npm run build -- --configuration development` passes (run with `npm.cmd` in the sandbox). | AC-002 | Yes |
| TEST-009 | Manual (script) | `add-feature-request` contains the user-reported rule, the automatic subagent rule for an unknown or different current-session family, and the rule to ask the user for a missing or unknown previous-step family; the "Models" section no longer offers the user a choice; neither review skill asks to confirm a user-reported family. | AC-009 | Yes |
| TEST-010 | Manual (script) | `review-feature-plan` contains the status → log → document-only commit order at `PLAN APPROVED`; `review-feature-code` describes committing the review results before the pull request; `git log --oneline` on `feature/move-files` shows a plan-only commit before the first code commit. | AC-010 | Yes |
| TEST-011 | Manual (script) | A search of `build-feature-request` finds no scope-confirmation step. | AC-011 | Yes |
| TEST-012 | Manual | Read the three chain skills for the automatic hand-overs and the two-round limit (counted in §11 by `review-feature-code`); read this feature's §13 between `PLAN APPROVED` and `READY FOR CODE REVIEW` for user questions other than deviations and planned human-observed tests. | AC-012 | Yes (by reading) |
| TEST-013 | Manual | Read `review-feature-code` for the pull request proposal (title format `<Feature title> (FEAT-<feature-name>)`, the six description parts, the base, and the disclosure of base commits that will be pushed) and the post-approval steps (push, normal pull request, link in §11, `PR OPENED`, log, commit, push; fallback to `READY FOR PR` with a reason). | AC-013 | Yes (by reading) |
| TEST-014 | Manual (script) | A search for `PR OPENED` finds it in the template, `general/README.md`, and `README.md`; reading those three files shows a description of the unattended chain, and `README.md` no longer says that the user confirms every status change. | AC-014 | Yes |
**Test requirements**

- Every acceptance criterion is covered.
- Existing functionality must not regress.
- Tests are repeatable.

## 8. Traceability

<!-- Owner: plan-feature-request -->

| Requirement | Task | Acceptance criteria | Test |
| --- | --- | --- | --- |
| REQ-001 | TASK-003, TASK-009, TASK-017 | AC-001 | TEST-001 |
| REQ-002 | TASK-004, TASK-009, TASK-017 | AC-002 | TEST-002, TEST-008 |
| REQ-003 | TASK-001, TASK-009 | AC-003 | TEST-003 |
| REQ-004 | TASK-005, TASK-008, TASK-009, TASK-017 | AC-004 | TEST-004 |
| REQ-005 | TASK-006, TASK-016, TASK-017 | AC-005 | TEST-005 |
| REQ-006 | TASK-002, TASK-007, TASK-008, TASK-016, TASK-017 | AC-006 | TEST-006 |
| REQ-007 | TASK-005, TASK-010, TASK-018 | AC-007 | TEST-007 |
| REQ-008 | TASK-005, TASK-010, TASK-018 | AC-008 | TEST-007 |
| REQ-009 | TASK-012, TASK-017 | AC-009 | TEST-009 |
| REQ-010 | TASK-011, TASK-013, TASK-015, TASK-017 | AC-010 | TEST-010 |
| REQ-011 | TASK-014, TASK-017 | AC-011 | TEST-011 |
| REQ-012 | TASK-013, TASK-014, TASK-015, TASK-016, TASK-017 | AC-012 | TEST-012 |
| REQ-013 | TASK-015, TASK-017 | AC-013 | TEST-013 |
| REQ-014 | TASK-016, TASK-017 | AC-014 | TEST-014 |
**Completeness check**

- [x] Every requirement has an implementation task.
- [x] Every requirement has acceptance criteria.
- [x] Every acceptance criterion has a test.
- [x] No task implements unspecified functionality.

TASK-002 and TASK-019 apply to all requirements.
## 9. Independent AI Review

<!-- Owner: review-feature-plan. The reviewer is from a different model
family than the Specification AI and does not modify files. -->

- [x] Requirements are clear and unambiguous.
- [x] No functional gaps identified.
- [x] Technical approach is appropriate. (Concerns resolved: fix-round check order; bootstrap order for part 2.)
- [x] Alternatives have been considered.
- [x] Assumptions are documented.
- [x] Dependencies are identified.
- [x] Tasks are sufficiently detailed. (Concerns resolved: TASK-011, TASK-012, and TASK-015 revised.)
- [x] Acceptance criteria are measurable.
- [x] Testing strategy provides sufficient coverage.
- [x] Traceability is complete.
- [x] Security and regression risks are addressed.

**Review result:** APPROVED WITH CONDITIONS

**Review findings:**
1. Major: §4 and TASK-015 incremented "Fix rounds" before checking `< 2`, which allows only one automatic fix round instead of two (REQ-012).
2. Minor: `review-feature-code/SKILL.md` step 4 always presents the findings to the user; TASK-015 did not change it, so the chain would pause on every review.
3. Minor: the current `build-feature-request` step 1 asks for a scope confirmation and sets `IN PROGRESS` before TASK-011, so the plan commit would hold `IN PROGRESS` and a user question would be logged (AC-012).
4. Minor: both review skills stop on an empty Specification AI or Implementation AI row, while REQ-009 says the user is asked when a previous-step family is missing.
- Strongest reason the plan might fail: written literally, the chain stops after one fix round and pauses at every code review, violating REQ-012.
- The reviewer confirmed that all findings of the previous review (summarized in §13) are resolved and that no specification change is needed.

**Plan author's response:**
This planning session (Anthropic Claude, `claude-opus-5.5`; verified) responded and checked the findings against `review-feature-code/SKILL.md` (steps 4 and 7) and `build-feature-request/SKILL.md` (step 1). It accepted all four findings and also replaced step 7 of `review-feature-code` with the new pull request flow.

**Conditions and user decisions:**
- Condition 1 (finding 1): check before incrementing; at 2, ask the user (§4, TASK-015). User decision 2026-12-17: approved; resolved in the plan.
- Condition 2 (finding 2): step 4 asks the user only for a disputed finding or after two failed rounds (§4, TASK-015). User decision 2026-12-17: approved; resolved in the plan.
- Condition 3 (finding 3): TASK-011 runs before build step 1 sets `IN PROGRESS`, without a scope confirmation (§4, TASK-011). User decision 2026-12-17: approved; resolved in the plan.
- Finding 4 (not a condition): the stop on an empty §12 row becomes a question to the user per REQ-009 (TASK-012). User decision 2026-12-17: include; resolved in the plan.
## 10. Implementation & Verification

<!-- Owner: build-feature-request -->

**Implementation**

- [x] Implementation started (requires approval).
- [ ] All tasks completed.
- [ ] No unrelated changes introduced.

**Verification**

- [ ] All automated tests passed.
- [ ] All acceptance criteria verified.
- [ ] No unresolved critical issues.
- [ ] Documentation updated.

**Implementation notes:**
TASK-001 to TASK-010 completed on `feature/move-files` (commit `bb304b1` plus uncommitted moves): eleven skills moved with `git mv`, the template moved to `general/add-feature-request/assets/`, `general/README.md` added, four README links updated. The spike folder `%TEMP%\move-files-spike` could not be removed while open in VS Code. Deviation 2026-12-17: during TASK-010 the user found four workflow improvements (model confirmation, baseline commits, no build scope confirmation, automatic code review and `PR OPENED`) and chose to include them in this feature; this changes §1 and §2, so the request returned to `DRAFT`.

## 11. Code Review & Definition of Done

<!-- Owner: review-feature-code. The reviewer is from a different model
family than the Implementation AI. It may run tests and builds but does not
modify files. A pull request is opened only after approval. -->

**Definition of Done**

- [ ] All tasks are completed and all acceptance criteria are verified with
  evidence.
- [ ] The reviewer reran the tests independently, and they pass.
- [ ] No regressions: existing tests, build, and lint pass.
- [ ] Security checked: no secrets, safe input handling, no vulnerable
  dependencies.
- [ ] The code follows project conventions, with no unrelated changes.
- [ ] Documentation is updated, and file names reflect their contents.
- [ ] The implementation plan is complete: no placeholders, full
  traceability, and an up-to-date decision log.

**Independent test results:**
[Commands run, environment, and results.]

**Review findings:**
[Each finding with severity and evidence (file and line) or stated
uncertainty.]

**Implementer's response:**
[Who responded (the build session, or the same model family in a new
session), and the user's decisions on disputed findings.]

**Review result:** [APPROVED / CHANGES REQUESTED]

**Final status:** [READY FOR PR / INCOMPLETE]

**Pull request:** [Link, once opened]

## 12. Approval

<!-- Each skill fills its own row. Model families are marked verified or
user-reported. -->

| Role | Name / Agent | Decision | Date |
| --- | --- | --- | --- |
| Specification AI | Anthropic Claude (`claude-opus-5.5`; verified by the runtime) | Revised plan agreed by the user | 2026-12-17 |
| Review AI | Google Gemini (`gemini-4-neon`; verified by the runtime) | APPROVED WITH CONDITIONS; conditions resolved in the plan | 2026-12-17 |
| Human reviewer | User (@anniekvandijk-gt) | Approved the conditions and building | 2026-12-17 |
| Implementation AI | [Model family] | [Decision] | [Date] |
| Code Review AI | [Model family] | [Decision] | [Date] |

**Implementation is only authorized after the required plan review approval.
A pull request is only authorized after the code review approval.**

## 13. Decision Log

<!-- Every skill adds an entry for each status change, user agreement,
decision, and change to an agreed section. Newest last. -->

- 2026-12-16 — add-feature-request — Captured (old status `Idea`). The user agreed the goal, decisions, and AC1–AC3 (old status `Agreed`). Decisions: two groups under `.github/skills`; a reusable group with the four workflow skills, the templates, and its own README; a project-specific group with the six link and infopage skills; manual copying; outputs under `docs/features/<name>/`.
- 2026-12-16 — plan-feature-request — Plan by OpenAI GPT (gpt-6-luna; user-confirmed) agreed (old status `Planned`).
- 2026-12-16 — review-feature-plan — Independent review by Anthropic Claude (claude-sonnet-5.5; verified); response by a new gpt-6-luna session. Findings: nested discovery is undocumented (blocking; now ASM-001 and TASK-001); stale README reference in the template; template paths under-specified; filename-check convention kept as general; README contents unspecified; repository-wide stale-path search needed; `git mv` on a branch with a full revert. The user accepted all revisions. The plan was then restructured, and the user did not approve building because they wanted workflow changes first.
- 2026-12-17 — workflow change — Migrated from `feature-request.md` and `plan.md` to this document; status reset to `DRAFT`. Requirements now cover one implementation plan template instead of two templates; AC1–AC3 were split into AC-001 to AC-008 (awaiting agreement). Sections 4, 5, 7, and 8 were carried over from the previous plan and must be confirmed by `plan-feature-request` after `SPECIFIED`. A new independent review is required.
- 2026-12-17 — workflow change — Added the `review-feature-code` skill and section 11 (Code Review & Definition of Done); sections renumbered. Proposed scope updated from four to five workflow skills and from ten to eleven skills in REQ-001, REQ-003, AC-001, AC-003, AC-007, and the related tasks (awaiting agreement).
- 2026-12-17 — workflow change — Renamed the statuses `IMPLEMENTED` to `READY FOR REVIEW` and `COMPLETE` to `READY FOR PR`, so they do not suggest that a merge has happened.
- 2026-12-17 — workflow change — Models agreed by the user: `claude-opus-5.5` (Anthropic Claude) for specify, plan, and build; `gemini-4-neon` (Google Gemini) for plan review and code review.
- 2026-12-17 — add-feature-request — Specification redone. ASM-002 (template path) became REQ-004: all files the reusable workflow needs live in `general/`, with the template in `general/add-feature-request/assets/`. Q-001 answered: if nested discovery fails, back to `DRAFT`. Reuse stays manual copying. REQ-005 narrowed to a README with only skill information and the status flow; REQ-006 narrowed to fixing links to moved files only. §1 rewritten in Dutch. §2, §3, and §6 recorded; awaiting explicit agreement before `SPECIFIED`.
- 2026-12-17 — add-feature-request — At the user's request, §1, §2, §3, and §6 translated into English; content unchanged.
- 2026-12-17 — add-feature-request — Status `DRAFT` → `SPECIFIED`. The user explicitly agreed to §1, §2, §3, and §6 (REQ-001 to REQ-008, AC-001 to AC-008); no blocking questions remain. Workflow rule changed: all document content is written in English.
- 2026-12-17 — plan-feature-request — §4, §5, §7, §8, and the §6 verification lines revised. Key facts: workflow files untracked, so TASK-002 adds a baseline commit on `feature/move-files` (approved by the user); template moves to `general/add-feature-request/assets/`; only four README links change. The user will open the disposable repository for TASK-010. Status `SPECIFIED` → `PLANNED`.
- 2026-12-17 — review-feature-plan — Independent review by Google Gemini (`gemini-4-neon`): APPROVED WITH CONDITIONS, six findings. Plan author (original planning session, `claude-opus-5.5`) accepted all, finding 5 in part. The user agreed to all three conditions; resolved in §4, §5, §7, and §8. Status stays `PLANNED` pending the user's approval to build.
- 2026-12-17 — review-feature-plan — The user approved the revised plan for building. Status `PLANNED` → `APPROVED`.
- 2026-12-17 — workflow change — Renamed statuses: `PLANNED` → `READY FOR PLAN REVIEW`, `APPROVED` → `PLAN APPROVED`, `REJECTED` → `PLAN REJECTED`, `READY FOR REVIEW` → `READY FOR CODE REVIEW`. Review results are unchanged. Current status set to `PLAN APPROVED`.
- 2026-12-17 — add-feature-request — Workflow change: §1 gained "Premise check" and "Approach options". At the user's request, the specification is redone: status `PLAN APPROVED` → `DRAFT`. The earlier plan review (§9) is superseded, and the Specification AI, Review AI, and Human reviewer approvals are reset; planning and plan review must be redone.
- 2026-12-17 — add-feature-request — Premise check recorded; Q-002 to Q-004 answered; direction confirmed. Approach chosen: conventional plus a version marker. REQ-005 and AC-005 extended with the version line. The user explicitly agreed to §1, §2, and §6. Status `DRAFT` → `SPECIFIED`.
- 2026-12-17 — plan-feature-request — Plan revised for the version marker (TASK-006, TEST-005), the not-chosen ambitious option (§4), and the current git state (§4, TASK-002). The user gave permission for the TASK-002 commit on `updating-and-cleaning` and agreed to the plan. Status `SPECIFIED` → `READY FOR PLAN REVIEW`.
- 2026-12-17 — review-feature-plan — Second independent review by Google Gemini (`gemini-4-neon`): APPROVED WITH CONDITIONS, three findings. The plan author (original planning session, `claude-opus-5.5`) accepted all. The user approved condition 1 and findings 2 and 3, which are resolved in §4 and §5, and approved building. Status `READY FOR PLAN REVIEW` → `PLAN APPROVED`.
- 2026-12-17 — build-feature-request — The user confirmed the build scope (TASK-001 to TASK-011). Status `PLAN APPROVED` → `IN PROGRESS`. Implementation model: Anthropic Claude (`claude-opus-5.5`; verified).
- 2026-12-17 — build-feature-request — TASK-001 to TASK-010 done; AC-001 to AC-008 passed with evidence in §6. Deviation: the user asked to add four workflow changes found in the portability test (1: a user-reported model family counts as confirmed; if unknown, run the step in a subagent with the agreed model and log it; 2: baseline commits after plan approval and after code review; 3: no scope confirmation in the build; 4: automatic code review, automatic PR, new status `PR OPENED`). This adds scope, so status `IN PROGRESS` → `DRAFT`; back to `add-feature-request`. Work so far stays on `feature/move-files` (uncommitted).
- 2026-12-17 — add-feature-request — Specification extended with the workflow changes. Premise checked; direction: unattended chain up to `READY FOR PR`, then the user's check of the pull request proposal. Approach: ambitious, stopping at `READY FOR PR`. Added REQ-009 to REQ-014, AC-009 to AC-014, and ASM-003. REQ-006 and AC-006 widened to allow the status table change required by REQ-014 (a consequence of REQ-014). REQ-005, REQ-007, and REQ-008 reopened for re-verification; AC-007 requires a full rerun of the portability test (user's choice). The user explicitly agreed to §1, §2, and §6. Status `DRAFT` → `SPECIFIED`.
- 2026-12-17 — plan-feature-request — Plan extended for REQ-009 to REQ-014: §4 rewritten (part 2), TASK-011 to TASK-019 added (the former filename check is now TASK-019), TEST-009 to TEST-014 added, TEST-005 to TEST-007 updated, §8 extended. TASK-001 to TASK-010 stay ticked. Awaiting the user's agreement.
- 2026-12-17 — plan-feature-request — The user agreed to the extended plan and to the AC-012 clarification (planned human-observed tests are not user questions). Status `SPECIFIED` → `READY FOR PLAN REVIEW`.
- 2026-12-17 — review-feature-plan — Independent review by Google Gemini (`gemini-4-neon`; verified): APPROVED WITH CONDITIONS. The plan author (Anthropic Claude, `claude-opus-5.5`; verified) accepted the blocking findings on staged verification, commit ordering, and README scope; the user chose to re-specify AC-010/012/013 rather than add a staged-verification exception, approved the commit reordering, approved widening README scope to include the introductory sentence, and chose to ask the user when the previous-step model family is missing or unknown. Status `READY FOR PLAN REVIEW` → `PLAN REJECTED`; return to add-feature-request, then replan and review.
- 2026-12-17 — add-feature-request — Re-specification of the plan-review decisions only; direction and chosen approach unchanged. Status `PLAN REJECTED` → `DRAFT`. Changes: REQ-006, AC-006, and the out-of-scope bullet widened to the feature workflow section (introductory sentence and status table); AC-010 no longer requires a review commit before the pull request in this feature's history; AC-012 checks §13 only up to `READY FOR CODE REVIEW`; AC-013 checks only the skill description, not this feature's pull request; AC-014 also requires a description of the unattended chain; REQ-009 and AC-009 distinguish an unknown current-session family (subagent, logged) from a missing or unknown previous-step family in §12 (ask the user). Commit ordering (condition 2) is left to planning. The user explicitly agreed to §1, §2, and §6; no blocking questions. Status `DRAFT` → `SPECIFIED`. Planning and plan review must be redone.
- 2026-12-17 — plan-feature-request — Plan revised for the re-specification and the review findings: status → log → commit order (TASK-011, TASK-013, TASK-015) plus a post-PR document commit and push; fix-round counting moved to `review-feature-code`; automatic subagent rule replaces the user choice in "Models", and a missing or unknown previous-step family asks the user (TASK-012); the base-branch push is disclosed in the PR proposal; README introductory sentence included (TASK-016); TEST-010, TEST-012, TEST-013, and TEST-014 limited to evidence available at `READY FOR CODE REVIEW`; TEST-003 dropped from TASK-017; §4 corrections (four skills, TASK-018). The user agreed to the revised plan. Status `SPECIFIED` → `READY FOR PLAN REVIEW`.
- 2026-12-17 — review-feature-plan — Third independent review by Google Gemini (`gemini-4-neon`; verified): APPROVED WITH CONDITIONS, four findings; earlier findings confirmed resolved. The plan author (this planning session, `claude-opus-5.5`; verified) accepted all four. The user approved the three conditions and finding 4, resolved in §4, TASK-011, TASK-012, and TASK-015, and approved building. Status `READY FOR PLAN REVIEW` → `PLAN APPROVED`.
