# Feature Implementation Plan: Move files

> **Purpose:** Define, review, and verify a feature before implementation.
>
> - **Status:** SPECIFIED
> - **Feature ID:** FEAT-move-files
> - **Created:** 2026-12-16
> - **Author:** User with OpenAI GPT (gpt-6-luna; user-confirmed)
> - **Reviewer:** Pending

<!--
Status flow: DRAFT → SPECIFIED → PLANNED → APPROVED → IN PROGRESS →
READY FOR REVIEW → READY FOR PR.
Exceptions:
- REJECTED: the plan review rejected the plan; back to planning.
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

## 2. Requirements

<!-- Owner: add-feature-request; build-feature-request updates Status.
Priority: MUST / SHOULD / COULD. Status: OPEN / DONE. -->

| ID | Requirement | Priority | Status |
| --- | --- | --- | --- |
| REQ-001 | The five feature workflow skills (`add-feature-request`, `plan-feature-request`, `review-feature-plan`, `build-feature-request`, `review-feature-code`) are in `.github/skills/general/`. | MUST | OPEN |
| REQ-002 | The six link and infopage skills are in `.github/skills/project-specific/`, including their `assets`. | MUST | OPEN |
| REQ-003 | All eleven skills are discoverable by Copilot after the move. | MUST | OPEN |
| REQ-004 | Every file the reusable workflow needs is in `general/`. The template is in `general/add-feature-request/assets/`. | MUST | OPEN |
| REQ-005 | `general/README.md` contains only information about the skills: which skills there are, what each skill does, and the status flow. | MUST | OPEN |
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

## 4. Technical Approach

<!-- Owner: plan-feature-request -->
<!-- Carried over from the previous plan; to be confirmed by plan-feature-request. -->

**Proposed solution**
Move complete skill directories with `git mv` on a feature branch, so existing resources (such as `assets/`) stay with each skill. `add-feature-request` references the template as `../implementation-plan-template.md`. The workflow explanation moves from the project README to `general/README.md`; the project README links to it.

- Facts: the project README documents the workflow and links to the template in `docs/features/` ([README.md](../../../README.md)); `add-feature-request` references that path ([SKILL.md](../../../.github/skills/add-feature-request/SKILL.md)); the other four workflow skills refer to the shared rules in `add-feature-request` by name; `package.json` has no Markdown or skill-structure validation ([package.json](../../../package.json)).

**Affected components**

- `.github/skills/` (eleven skill directories)
- `docs/features/implementation-plan-template.md`
- `README.md`

**Alternatives considered**

- Keep the skills flat and only document their roles: simpler, but not reusable by copying a single group.
- Flat skills with a name prefix, or a copy script: rejected because they change the agreed structure or add a distribution mechanism.

**Risks and rollback**

- Nested discovery or relative template resolution may fail (ASM-001, ASM-002). TASK-001 tests this before anything moves; on failure, stop and return to `add-feature-request`.
- Rollback: revert all changes on the feature branch, preserving unrelated work and user data.

## 5. Implementation Tasks

<!-- Owner: plan-feature-request; build-feature-request ticks tasks.
Carried over from the previous plan; to be confirmed by plan-feature-request. -->

- [ ] **TASK-001:** Go/no-go spike: in a disposable repository, stage the proposed nested layout and confirm that VS Code discovers all eleven skills and that the template resolves from `add-feature-request`. On failure, stop before moving anything.
  - Requirements: REQ-003, REQ-004
  - Component: disposable test repository
  - Verification: skill list in VS Code; template loaded
- [ ] **TASK-002:** Create a feature branch and record the initial `git status`.
  - Requirements: all
  - Component: repository
  - Verification: branch exists; status recorded
- [ ] **TASK-003:** `git mv` the five feature workflow skills into `.github/skills/general/`.
  - Requirements: REQ-001
  - Component: `.github/skills/`
  - Verification: directory inventory
- [ ] **TASK-004:** `git mv` the six link and infopage skills into `.github/skills/project-specific/`, with their resources.
  - Requirements: REQ-002
  - Component: `.github/skills/`
  - Verification: directory inventory, assets present
- [ ] **TASK-005:** `git mv` the template into `general/` and update `add-feature-request` to reference `../implementation-plan-template.md`, keeping the `docs/features/<name>/` output location.
  - Requirements: REQ-004, REQ-008
  - Component: `general/`
  - Verification: the skill loads the template
- [ ] **TASK-006:** Add `general/README.md` with the copy location, output convention, status flow, and filename-check convention.
  - Requirements: REQ-005, REQ-007
  - Component: `general/README.md`
  - Verification: README review against REQ-005
- [ ] **TASK-007:** Replace the project README's workflow section with a link to `general/README.md`, and update links to project-specific skills and assets.
  - Requirements: REQ-006
  - Component: `README.md`
  - Verification: link check
- [ ] **TASK-008:** Search the entire repository, including `docs/`, for old skill and template paths.
  - Requirements: REQ-004, REQ-006
  - Component: repository
  - Verification: only intentional matches remain
- [ ] **TASK-009:** In this repository, check the inventory, resources, links, and discovery of all eleven skills.
  - Requirements: REQ-001, REQ-002, REQ-003
  - Component: `.github/skills/`
  - Verification: TEST-001 to TEST-003
- [ ] **TASK-010:** Portability test: copy `general/` into an empty `.github/skills/` in a disposable repository and run all five workflows with a trivial "add hello.txt" feature.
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
  - Verification: [Filled in by plan-feature-request]
  - Evidence: [Filled in during build]
- [ ] **AC-002:** `.github/skills/project-specific/` contains exactly the six skill directories; `add-link/assets/link.template.md` and `add-infopage/assets/infopage.template.md` still exist.
  - Requirement: REQ-002
  - Verification: [Filled in by plan-feature-request]
  - Evidence: [Filled in during build]
- [ ] **AC-003:** All eleven skills appear in VS Code under Chat: Open Customizations > Skills.
  - Requirement: REQ-003
  - Verification: [Filled in by plan-feature-request]
  - Evidence: [Filled in during build]
- [ ] **AC-004:** `general/add-feature-request/assets/implementation-plan-template.md` exists and `docs/features/implementation-plan-template.md` no longer does; the five `SKILL.md` files reference no file outside `general/`, except their output in `docs/features/<name>/`.
  - Requirement: REQ-004
  - Verification: [Filled in by plan-feature-request]
  - Evidence: [Filled in during build]
- [ ] **AC-005:** `general/README.md` names all five workflow skills, with a short description of each, and the status flow; it covers no other topics, such as installation or project conventions.
  - Requirement: REQ-005
  - Verification: [Filled in by plan-feature-request]
  - Evidence: [Filled in during build]
- [ ] **AC-006:** Every relative link in the project README points to an existing file, and `git diff README.md` shows only changed link paths.
  - Requirement: REQ-006
  - Verification: [Filled in by plan-feature-request]
  - Evidence: [Filled in during build]
- [ ] **AC-007:** In a disposable repository with an empty `.github/skills/` and a copy of `general/`, all five skills are discovered, a test feature "hello.txt" runs through the workflow to `READY FOR PR`, and a case-insensitive search of the copy for `alpacamundo` and `src/app` finds nothing.
  - Requirement: REQ-007
  - Verification: [Filled in by plan-feature-request]
  - Evidence: [Filled in during build]
- [ ] **AC-008:** In that test, the implementation plan is at `docs/features/<name>/implementation-plan.md` in the receiving repository.
  - Requirement: REQ-008
  - Verification: [Filled in by plan-feature-request]
  - Evidence: [Filled in during build]

## 7. Testing Strategy

<!-- Owner: plan-feature-request. Carried over; to be confirmed. -->

| ID | Type | Description | Covers |
| --- | --- | --- | --- |
| TEST-001 | Manual | Inventory of `general/` | AC-001 |
| TEST-002 | Manual | Inventory of `project-specific/` and its resources | AC-002 |
| TEST-003 | Manual | VS Code skill list, in the spike repository and in this repository | AC-003 |
| TEST-004 | Manual | Template exists and loads; repository-wide search for old paths | AC-004 |
| TEST-005 | Manual | README review against REQ-005 | AC-005 |
| TEST-006 | Manual | Project README link check | AC-006 |
| TEST-007 | End-to-end | Portability test with a "hello.txt" feature and the search for project-specific strings | AC-007, AC-008 |

**Test requirements**

- Every acceptance criterion is covered.
- Existing functionality must not regress.
- Tests are repeatable.

## 8. Traceability

<!-- Owner: plan-feature-request. Carried over; to be confirmed. -->

| Requirement | Task | Acceptance criteria | Test |
| --- | --- | --- | --- |
| REQ-001 | TASK-003, TASK-009 | AC-001 | TEST-001 |
| REQ-002 | TASK-004, TASK-009 | AC-002 | TEST-002 |
| REQ-003 | TASK-001, TASK-009 | AC-003 | TEST-003 |
| REQ-004 | TASK-001, TASK-005, TASK-008 | AC-004 | TEST-004 |
| REQ-005 | TASK-006 | AC-005 | TEST-005 |
| REQ-006 | TASK-007, TASK-008 | AC-006 | TEST-006 |
| REQ-007 | TASK-006, TASK-010 | AC-007 | TEST-007 |
| REQ-008 | TASK-005, TASK-010 | AC-008 | TEST-007 |

**Completeness check**

- [ ] Every requirement has an implementation task.
- [ ] Every requirement has acceptance criteria.
- [ ] Every acceptance criterion has a test.
- [ ] No task implements unspecified functionality.

## 9. Independent AI Review

<!-- Owner: review-feature-plan. A new review is required after the
migration; see §13 for the earlier review. -->

- [ ] Requirements are clear and unambiguous.
- [ ] No functional gaps identified.
- [ ] Technical approach is appropriate.
- [ ] Alternatives have been considered.
- [ ] Assumptions are documented.
- [ ] Dependencies are identified.
- [ ] Tasks are sufficiently detailed.
- [ ] Acceptance criteria are measurable.
- [ ] Testing strategy provides sufficient coverage.
- [ ] Traceability is complete.
- [ ] Security and regression risks are addressed.

**Review result:** [APPROVED / APPROVED WITH CONDITIONS / REJECTED]

**Review findings:**
[Each finding with evidence or stated uncertainty, and the strongest reason
the plan might fail.]

**Plan author's response:**
[Who responded (the planning session, or the same model family in a new
session) and the proposed revisions.]

**Conditions and user decisions:**
[Each condition or disputed finding, and the user's decision: resolve it in
the plan now, or check it during the build.]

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
| Specification AI | [Model family] | [Decision] | [Date] |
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
