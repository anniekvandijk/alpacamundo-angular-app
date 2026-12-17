# Feature Implementation Plan: Move files

> **Purpose:** Define, review, and verify a feature before implementation.
>
> - **Status:** READY FOR PLAN REVIEW
> - **Feature ID:** FEAT-move-files
> - **Created:** 2026-12-16
> - **Author:** User with OpenAI GPT (gpt-6-luna; user-confirmed)
> - **Reviewer:** Pending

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
The `.github/skills` directory has two groups: `general/`, with the five feature workflow skills and everything they need, which can be copied manually to another repository; and `project-specific/`, with the six link and infopage skills. Benefits: the developer.

**Scope**

- Group the eleven skills into `general/` and `project-specific/` under `.github/skills/`.
- Move the implementation plan template into `general/`.
- Add a README to `general/` with information about the skills.
- Update the links in the project README to moved files.

**Out of scope**

- Changing application code.
- Redesigning the behavior of the six project-specific skills.
- An automatic distribution or installation mechanism.
- Changing any other content of the project README.

**Premise check**

- Might be the wrong problem: the real goal is reuse in other projects, not folder structure; only the template location outside the skills blocks copying today. Manual copies drift from the source. Nested skill discovery may not be supported (ASM-001).
- Clarify before proceeding: answered in Q-002 to Q-004 (two other projects; a one-time copy is fine; copies must work unchanged).
- Direction confirmed: 2026-12-17. This is a test project; moving the skills to a central place may follow later and is out of scope.

**Approach options**

- Conventional: two folders, the template in `general/add-feature-request/assets/`, a README for `general/`, and manual copying; checks are manual or one-off scripts during the build.
- Ambitious: the conventional approach plus a self-check script inside `general/` that validates skill names, the template, and references after every copy, and a version marker in `general/README.md`. Extra cost: one script that needs Node, and a slightly larger README.
- Chosen: conventional plus the version marker only (2026-12-17). The user's reason: not yet sure how the skills will be used in other projects.

## 2. Requirements

<!-- Owner: add-feature-request; build-feature-request updates Status.
Priority: MUST / SHOULD / COULD. Status: OPEN / DONE. -->

| ID | Requirement | Priority | Status |
| --- | --- | --- | --- |
| REQ-001 | The five feature workflow skills (`add-feature-request`, `plan-feature-request`, `review-feature-plan`, `build-feature-request`, `review-feature-code`) are in `.github/skills/general/`. | MUST | OPEN |
| REQ-002 | The six link and infopage skills are in `.github/skills/project-specific/`, including their `assets`. | MUST | OPEN |
| REQ-003 | All eleven skills are discoverable by Copilot after the move. | MUST | OPEN |
| REQ-004 | Every file the reusable workflow needs is in `general/`. The template is in `general/add-feature-request/assets/`. | MUST | OPEN |
| REQ-005 | `general/README.md` contains only information about the skills: which skills there are, what each skill does, the status flow, and a version line. | MUST | OPEN |
| REQ-006 | In the project README, only the links to moved files (skills, assets, and the template) are updated; the rest of the README is unchanged. | MUST | OPEN |
| REQ-007 | `general/` works after manual copying into another repository, without Alpacamundo-specific paths or documentation. | MUST | OPEN |
| REQ-008 | Copied workflows save their implementation plan in `docs/features/<name>/` of the receiving repository. | MUST | OPEN |

## 3. Assumptions & Open Questions

<!-- Owner: add-feature-request; plan-feature-request may add technical items.
Blocking questions must be resolved before implementation. -->

### Assumptions

- **ASM-001:** Copilot discovers skills one level deeper, in `.github/skills/<group>/<skill>/SKILL.md`. The [VS Code Agent Skills reference](https://code.visualstudio.com/docs/agents/reference/agent-skills-reference) does not document this.
  - Impact if incorrect: the agreed structure does not work; the request returns to `DRAFT` (see Q-001).
- **ASM-002:** The chosen models are available in the receiving repository.
  - Impact if incorrect: the user chooses other models at the start of the workflow.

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
First run a go/no-go spike for nested skill discovery (ASM-001). Then, on a new branch `feature/move-files`, move the eleven skill directories with `git mv` into `general/` and `project-specific/`, and move the template into `general/add-feature-request/assets/`. The `Template` row in `add-feature-request` becomes `assets/implementation-plan-template.md`, a path inside the skill's own directory, as the VS Code Agent Skills reference describes. Add `general/README.md` with a `Version: 1.0.0` line and update only the four affected links in the project README.

- Fact: the workflow skills, `docs/`, and `README.md` are tracked since commit `316f430`. Today's workflow changes are uncommitted: the five workflow `SKILL.md` files, `README.md`, the template, and this document (`git status --short`). They must be committed first, so that `git diff updating-and-cleaning -- README.md` (AC-006) shows only this feature's link changes.
- Fact: the only references to moved paths are the `Template` row in `.github/skills/add-feature-request/SKILL.md` (line 14) and four links in `README.md` (lines 19, 150, 153, 160).
- Fact: the link and infopage skills reference their templates relatively (`assets/link.template.md`, `assets/infopage.template.md`) and the repository by root-relative paths (`scripts/`, `src/`), so moving their directories does not break them.
- Fact: no build script references `.github/` or `docs/`, and `.dockerignore` excludes both (lines 5 and 16); the application build is not affected.
- Assumption: ASM-001 (nested discovery). TASK-001 tests it before anything moves.

**Affected components**

- `.github/skills/` (eleven skill directories)
- `.github/skills/add-feature-request/SKILL.md` (`Template` row)
- `docs/features/implementation-plan-template.md` (moved)
- `.github/skills/general/README.md` (new)
- `README.md` (four links)

**Alternatives considered**

- Keep the skills flat and only document their roles: simpler, but `general/` could not be copied as one directory.
- Flat skills with a name prefix, or a copy script: rejected because they change the agreed structure or add a distribution mechanism (out of scope).
- Template loose in `general/`, referenced as `../`: rejected by the user in favor of the documented in-skill `assets/` location.
- The ambitious option from §1 (a self-check script inside `general/`): not chosen by the user; only its version marker is included.

**Risks and rollback**

- Nested discovery may fail (ASM-001). Mitigation: TASK-001 runs before any change; on failure, stop and return the request to `DRAFT` (Q-001).
- TASK-001 verifies discovery in VS Code only. The Copilot CLI is not tested, because the user does not use it yet; test it there before relying on it.
- Rollback: `git revert` the move commit, or delete the feature branch; `updating-and-cleaning` stays intact.

## 5. Implementation Tasks

<!-- Owner: plan-feature-request; build-feature-request ticks tasks.
Tasks are small, independently verifiable, and linked to requirements. -->

- [ ] **TASK-001:** Go/no-go spike: in a disposable repository, recreate the nested layout (`.github/skills/general/<skill>/SKILL.md` and `.github/skills/project-specific/<skill>/SKILL.md`) and confirm that all eleven skills appear in VS Code. On failure, stop and return the request to `DRAFT`.
  - Requirements: REQ-003
  - Component: disposable test repository
  - Verification: TEST-003 (spike)
- [ ] **TASK-002:** On `updating-and-cleaning`, commit all uncommitted workflow changes (the five workflow `SKILL.md` files, `README.md`, the template, and this document), then create branch `feature/move-files`.
  - Requirements: REQ-006
  - Component: repository
  - Verification: `git status --short` is clean
- [ ] **TASK-003:** `git mv` the five workflow skill directories into `.github/skills/general/`.
  - Requirements: REQ-001
  - Component: `.github/skills/`
  - Verification: TEST-001
- [ ] **TASK-004:** `git mv` the six link and infopage skill directories into `.github/skills/project-specific/`.
  - Requirements: REQ-002
  - Component: `.github/skills/`
  - Verification: TEST-002
- [ ] **TASK-005:** `git mv` `docs/features/implementation-plan-template.md` to `.github/skills/general/add-feature-request/assets/implementation-plan-template.md`, and change the `Template` row in `add-feature-request` to `assets/implementation-plan-template.md`.
  - Requirements: REQ-004, REQ-007, REQ-008
  - Component: `general/add-feature-request/`
  - Verification: TEST-004
- [ ] **TASK-006:** Write `.github/skills/general/README.md` with only the five skills, a short description of each, the status flow, and the line `Version: 1.0.0`.
  - Requirements: REQ-005
  - Component: `general/README.md`
  - Verification: TEST-005
- [ ] **TASK-007:** In `README.md`, update only the four links to moved files (template, `add-link` skill, `add-link` template, `edit-link` skill).
  - Requirements: REQ-006
  - Component: `README.md`
  - Verification: TEST-006
- [ ] **TASK-008:** Search the whole repository for old skill and template paths; matches may remain only in `docs/features/move-files/implementation-plan.md`.
  - Requirements: REQ-004, REQ-006
  - Component: repository
  - Verification: TEST-004, TEST-006
- [ ] **TASK-009:** In this repository, run TEST-001 to TEST-006 and TEST-008.
  - Requirements: REQ-001, REQ-002, REQ-003, REQ-004, REQ-005, REQ-006
  - Component: repository
  - Verification: TEST-001 to TEST-006, TEST-008
- [ ] **TASK-010:** Portability test: copy `general/` into an empty `.github/skills/` of a disposable git repository in `$env:TEMP\move-files-portability`, outside this repository, which the user opens in VS Code. Run the "hello.txt" test feature through the workflow up to `READY FOR PR`, without opening a real pull request. Remove the disposable repository afterwards.
  - Requirements: REQ-007, REQ-008
  - Component: disposable receiving repository
  - Verification: TEST-007
- [ ] **TASK-011:** Check that each changed file's name still reflects its contents.
  - Requirements: all
  - Component: all changed files
  - Verification: review of the changed-file list
## 6. Acceptance Criteria

<!-- Owner: add-feature-request (behavior and requirement);
plan-feature-request (verification); build-feature-request (tick and evidence).
Every requirement has at least one measurable criterion. -->

- [ ] **AC-001:** `.github/skills/general/` contains exactly the five workflow skill directories and `README.md`.
  - Requirement: REQ-001
  - Verification: TEST-001
  - Evidence: [Filled in during build]
- [ ] **AC-002:** `.github/skills/project-specific/` contains exactly the six skill directories; `add-link/assets/link.template.md` and `add-infopage/assets/infopage.template.md` still exist.
  - Requirement: REQ-002
  - Verification: TEST-002
  - Evidence: [Filled in during build]
- [ ] **AC-003:** All eleven skills appear in VS Code under Chat: Open Customizations > Skills.
  - Requirement: REQ-003
  - Verification: TEST-003
  - Evidence: [Filled in during build]
- [ ] **AC-004:** `general/add-feature-request/assets/implementation-plan-template.md` exists and `docs/features/implementation-plan-template.md` no longer does; the five `SKILL.md` files reference no file outside `general/`, except their output in `docs/features/<name>/`.
  - Requirement: REQ-004
  - Verification: TEST-004
  - Evidence: [Filled in during build]
- [ ] **AC-005:** `general/README.md` names all five workflow skills, with a short description of each, the status flow, and exactly one version line in the form `Version: <major>.<minor>.<patch>`, starting at `1.0.0`; it covers no other topics, such as installation or project conventions.
  - Requirement: REQ-005
  - Verification: TEST-005
  - Evidence: [Filled in during build]
- [ ] **AC-006:** Every relative link in the project README points to an existing file, and `git diff README.md` shows only changed link paths.
  - Requirement: REQ-006
  - Verification: TEST-006
  - Evidence: [Filled in during build]
- [ ] **AC-007:** In a disposable repository with an empty `.github/skills/` and a copy of `general/`, all five skills are discovered, a test feature "hello.txt" runs through the workflow to `READY FOR PR`, and a case-insensitive search of the copy for `alpacamundo` and `src/app` finds nothing.
  - Requirement: REQ-007
  - Verification: TEST-007
  - Evidence: [Filled in during build]
- [ ] **AC-008:** In that test, the implementation plan is at `docs/features/<name>/implementation-plan.md` in the receiving repository.
  - Requirement: REQ-008
  - Verification: TEST-007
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
| TEST-005 | Manual (script) | Read `general/README.md`: all five skills with a short description and the status flow; no other topics. A search for `^Version: \d+\.\d+\.\d+$` finds exactly one line, `Version: 1.0.0`. | AC-005 | Yes |
| TEST-006 | Manual (script) | A script extracts every relative link from `README.md` and checks `Test-Path`; `git diff updating-and-cleaning -- README.md` shows only changed link paths. | AC-006 | Yes |
| TEST-007 | End-to-end | In a disposable git repository in `$env:TEMP\move-files-portability` with an empty `.github/skills/` and a copy of `general/`: all five skills appear; the "hello.txt" feature reaches `READY FOR PR`; `docs/features/<name>/implementation-plan.md` exists; a case-insensitive search of the copy for `alpacamundo` and `src/app` finds nothing. | AC-007, AC-008 | Search: yes. Workflow run: no, human-observed; recorded output and the resulting `implementation-plan.md` as evidence in §6 |
| TEST-008 | Regression | `npm run build -- --configuration development` passes, confirming the app is unaffected. | AC-002 | Yes |
**Test requirements**

- Every acceptance criterion is covered.
- Existing functionality must not regress.
- Tests are repeatable.

## 8. Traceability

<!-- Owner: plan-feature-request -->

| Requirement | Task | Acceptance criteria | Test |
| --- | --- | --- | --- |
| REQ-001 | TASK-003, TASK-009 | AC-001 | TEST-001 |
| REQ-002 | TASK-004, TASK-009 | AC-002 | TEST-002, TEST-008 |
| REQ-003 | TASK-001, TASK-009 | AC-003 | TEST-003 |
| REQ-004 | TASK-005, TASK-008, TASK-009 | AC-004 | TEST-004 |
| REQ-005 | TASK-006, TASK-009 | AC-005 | TEST-005 |
| REQ-006 | TASK-002, TASK-007, TASK-008, TASK-009 | AC-006 | TEST-006 |
| REQ-007 | TASK-005, TASK-010 | AC-007 | TEST-007 |
| REQ-008 | TASK-005, TASK-010 | AC-008 | TEST-007 |

**Completeness check**

- [x] Every requirement has an implementation task.
- [x] Every requirement has acceptance criteria.
- [x] Every acceptance criterion has a test.
- [x] No task implements unspecified functionality.

TASK-002 and TASK-011 apply to all requirements.
## 9. Independent AI Review

<!-- Owner: review-feature-plan. The reviewer is from a different model
family than the Specification AI and does not modify files.
Superseded: the request returned to DRAFT on 2026-12-17; a new review is
required after re-planning. -->

- [x] Requirements are clear and unambiguous.
- [x] No functional gaps identified.
- [x] Technical approach is appropriate. (Concern resolved: stale git-state facts corrected.)
- [x] Alternatives have been considered.
- [x] Assumptions are documented.
- [x] Dependencies are identified. (Concern: runtime dependencies such as VS Code discovery, model availability, and human availability for TASK-001 and TASK-010 are implicit in §3 and §5.)
- [x] Tasks are sufficiently detailed. (Concern resolved: TASK-002, TASK-008, and TASK-009 revised.)
- [x] Acceptance criteria are measurable.
- [x] Testing strategy provides sufficient coverage. (Concern resolved: rerun column added to §7.)
- [x] Traceability is complete. (Concern resolved: TASK-011 noted in §8.)
- [x] Security and regression risks are addressed. (Concern resolved: Copilot CLI risk noted in §4.)

**Review result:** APPROVED WITH CONDITIONS

**Review findings:**
1. Major: §4 fact 1 and TASK-002 were stale; commit `316f430` already tracks the workflow skills, `docs/`, and `README.md` (`git log`, `git status --short`).
2. Major: TEST-003 and the TEST-007 workflow run are interactive and cannot be rerun by the read-only code reviewer (`review-feature-code/SKILL.md`, §11 Definition of Done).
3. Major: TASK-009 did not run TEST-008.
4. Minor: TASK-008 allowed old paths only in the decision log, but they also appear in §4–§7 of this document.
5. Minor: TASK-001 verifies nested discovery in VS Code only; other harnesses such as the Copilot CLI may differ (uncertain; not documented).
6. Minor: TASK-011 was missing from §8.
- Strongest reason the plan might fail: nested skill discovery (`.github/skills/<group>/<skill>/SKILL.md`) is not documented by the VS Code Agent Skills reference or the agentskills.io specification; if it fails, TASK-001 stops the build and the request returns to `DRAFT` (Q-001).

**Plan author's response:**
The original planning session (Anthropic Claude, `claude-opus-5.5`; verified) responded. It verified finding 1 with `git log` (commit `316f430`, 2026-12-17 12:19) and accepted findings 1–4 and 6 in full and finding 5 in part (risk noted in §4; CLI test only if the user uses the CLI).

**Conditions and user decisions:**
- Condition 1 (findings 1): update §4 fact 1 and TASK-002 to the actual git state; drop the untracked-files risk. User decision 2026-12-17: resolve in the plan now. Done.
- Condition 2 (findings 3, 4): TASK-009 runs TEST-008; TASK-008 allows old paths anywhere in this document. User decision 2026-12-17: resolve in the plan now. Done.
- Condition 3 (findings 2, 6): add a "Rerun by code reviewer" column to §7 with human-observed evidence for TEST-003 and the TEST-007 run; disposable repository in `$env:TEMP\move-files-portability`, removed afterwards; note TASK-011 in §8. User decision 2026-12-17: resolve in the plan now. Done.
- Finding 5 (not a condition): risk noted in §4; the user does not use the Copilot CLI yet.
## 10. Implementation & Verification

<!-- Owner: build-feature-request -->

**Implementation**

- [ ] Implementation started (requires approval).
- [ ] All tasks completed.
- [ ] No unrelated changes introduced.

**Verification**

- [ ] All automated tests passed.
- [ ] All acceptance criteria verified.
- [ ] No unresolved critical issues.
- [ ] Documentation updated.

**Implementation notes:**
[Short summary of actual changes, deviations from the plan, and review
conditions handled.]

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
| Specification AI | Anthropic Claude (`claude-opus-5.5`; verified by the runtime) | Plan agreed by the user | 2026-12-17 |
| Review AI | [Model family] | [Decision] | [Date] |
| Human reviewer | [Name] | [Decision] | [Date] |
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
