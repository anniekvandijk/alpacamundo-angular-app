# Feature Implementation Plan: Move files

> **Purpose:** Define, review, and verify a feature before implementation.
>
> - **Status:** PR OPENED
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
The `.github/skills` directory has two groups: `general/`, with the five feature workflow skills and everything they need, which can be copied manually to another repository; and `project-specific/`, with the six link and infopage skills. The feature workflow also runs unattended from `PLAN APPROVED` to `READY FOR PR`, and opens a pull request after the user's check (status `PR OPENED`). A review approved with remarks is never treated as an approval: the user decides each remark, and fixed remarks are reviewed again. Benefits: the developer.

**Scope**

- Group the eleven skills into `general/` and `project-specific/` under `.github/skills/`.
- Move the implementation plan template into `general/`.
- Add a README to `general/` with information about the skills.
- Update the links in the project README to moved files.
- Workflow changes found in the portability test: user-reported model families count as confirmed, baseline commits, no build scope confirmation, an unattended chain from build to `READY FOR PR` with at most two fix rounds, and a pull request after the user's check (`PR OPENED`).
- Workflow changes found in the second portability test: a separate "approved with remarks" status for the plan review and the code review, decided per remark by the user, with a remarks table and a re-check of fixed remarks; and the code review expects workflow updates to the implementation plan.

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
- Review remarks (2026-12-17): might be the wrong problem, since the review skill itself softened a remark into "APPROVED"; a stricter rule ("any remark means not approved") could suffice without a new status. A decision on code-review remarks also interrupts the unattended chain. Q-005 to Q-007 answered. Direction confirmed with the user: a separate status for approved with remarks, for both reviews.

**Approach options**

- Conventional: two folders, the template in `general/add-feature-request/assets/`, a README for `general/`, and manual copying; checks are manual or one-off scripts during the build.
- Ambitious: the conventional approach plus a self-check script inside `general/` that validates skill names, the template, and references after every copy, and a version marker in `general/README.md`. Extra cost: one script that needs Node, and a slightly larger README.
- Chosen: conventional plus the version marker only (2026-12-17). The user's reason: not yet sure how the skills will be used in other projects.
- Workflow extension, conventional: adjust the four skills, so the code review starts automatically and the pull request opens automatically.
- Workflow extension, ambitious: one unattended chain from `PLAN APPROVED`: build, code review, at most two fix rounds for `CHANGES REQUESTED`, then a pull request. Extra risk: fixes go in without the user, though they are always reviewed again.
- Workflow extension, chosen (2026-12-17): ambitious, but the chain stops at `READY FOR PR`; the user checks the PR proposal (title, description, base) before the pull request is opened. Base: the branch the feature branch was created from; a normal pull request.
- Review remarks, conventional: two statuses `PLAN APPROVED WITH REMARKS` and `CODE APPROVED WITH REMARKS`; the user decides fix or accept per remark; fixes go back to planning or the build and are reviewed again; `APPROVED WITH CONDITIONS` is removed; the code review expects plan updates by the workflow skills.
- Review remarks, ambitious: the conventional approach plus a remarks table in §9 and §11 (ID, remark, decision, resolved in, re-review result), an explicit re-check of every fixed remark, and a check that each skill changed only its own plan sections. Extra cost: a template change, more document work, and longer documents. Risk: the reviewer may report ownership too strictly for shared fields.
- Review remarks, chosen (2026-12-17): ambitious.

## 2. Requirements

<!-- Owner: add-feature-request; build-feature-request updates Status.
Priority: MUST / SHOULD / COULD. Status: OPEN / DONE. -->

| ID | Requirement | Priority | Status |
| --- | --- | --- | --- |
| REQ-001 | The five feature workflow skills (`add-feature-request`, `plan-feature-request`, `review-feature-plan`, `build-feature-request`, `review-feature-code`) are in `.github/skills/general/`. | MUST | DONE |
| REQ-002 | The six link and infopage skills are in `.github/skills/project-specific/`, including their `assets`. | MUST | DONE |
| REQ-003 | All eleven skills are discoverable by Copilot after the move. | MUST | DONE |
| REQ-004 | Every file the reusable workflow needs is in `general/`. The template is in `general/add-feature-request/assets/`. | MUST | DONE |
| REQ-005 | `general/README.md` contains only information about the skills: which skills there are, what each skill does, the status flow, and a version line. | MUST | DONE |
| REQ-006 | In the project README, only the links to moved files (skills, assets, and the template) and the feature workflow section (the introductory sentence and the status table, REQ-014) are updated; the rest of the README is unchanged. | MUST | DONE |
| REQ-007 | `general/` works after manual copying into another repository, without Alpacamundo-specific paths or documentation. | MUST | DONE |
| REQ-008 | Copied workflows save their implementation plan in `docs/features/<name>/` of the receiving repository. | MUST | DONE |
| REQ-009 | A model family the user reported counts as confirmed and is not asked again. If the current session's model family is unknown or differs from "Models", the step runs in a subagent with the agreed model, and that is logged in §13. If a previous step's family in §12 is missing or unknown, the user is asked. | MUST | DONE |
| REQ-010 | Baseline commits: at `PLAN APPROVED` the plan document is committed; after an approved code review, the review results are committed before the pull request. | MUST | DONE |
| REQ-011 | `build-feature-request` starts without a scope confirmation. | MUST | DONE |
| REQ-012 | From `PLAN APPROVED`, build, code review, and at most two fix rounds for `CHANGES REQUESTED` run without the user up to `READY FOR PR`, except on a deviation, a decision on code-review remarks, or after two failed rounds. | MUST | DONE |
| REQ-013 | At `READY FOR PR`, the pull request proposal is shown: title `<Feature title> (FEAT-<feature-name>)`; a description with summary, changes, a REQ/AC/result table, tests, reviews, and a link to the implementation plan; and the source branch as base. After the user's approval: push, open a normal pull request, record the link in §11, and set `PR OPENED`. If that fails, the status stays `READY FOR PR` and the reason is reported. | MUST | DONE |
| REQ-014 | `PR OPENED` and the unattended chain appear in the template, `general/README.md`, and the project README. | MUST | DONE |
| REQ-015 | The plan review has the results `APPROVED`, `APPROVED WITH REMARKS`, or `REJECTED`; `APPROVED WITH REMARKS` sets the status `PLAN APPROVED WITH REMARKS` and replaces `APPROVED WITH CONDITIONS`. The user decides fix or accept per remark: all accepted gives `PLAN APPROVED`; any fix goes back to `plan-feature-request` (or `add-feature-request` if §1, §2, or §6 change), followed by a new plan review. | MUST | DONE |
| REQ-016 | The code review has the results `APPROVED`, `APPROVED WITH REMARKS`, or `CHANGES REQUESTED`; `APPROVED WITH REMARKS` sets the status `CODE APPROVED WITH REMARKS`. The user decides fix or accept per remark: all accepted gives `READY FOR PR`; any fix starts a fix round in `build-feature-request` that counts toward the two fix rounds, followed by a new code review. | MUST | DONE |
| REQ-017 | §9 and §11 of the template contain a remarks table with the columns ID, remark, the user's decision (fix or accept), resolved in, and re-review result. | MUST | DONE |
| REQ-018 | A new review checks every remark marked "fix" and records in the remarks table whether it is resolved. | MUST | DONE |
| REQ-019 | The code review treats updates to `implementation-plan.md` by the workflow skills in their own sections as expected; a change outside a skill's own sections is reported as a finding. | MUST | DONE |
| REQ-020 | `PLAN APPROVED WITH REMARKS` and `CODE APPROVED WITH REMARKS` appear in the template, `general/README.md`, and the project README; `APPROVED WITH CONDITIONS` no longer appears in `general/` or the project README. | MUST | DONE |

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
- **ASM-004:** "Approved with remarks" replaces the current plan-review result `APPROVED WITH CONDITIONS`; the review step no longer resolves remarks itself.
  - Impact if incorrect: two overlapping results.
- **ASM-005:** After a code review with remarks, the build fixes the remarks the user marked "fix", followed by a new code review.
  - Impact if incorrect: the code-review route needs a different status.
- **ASM-006:** The plan-document exception applies only to updates by the workflow skills in their own sections.
  - Impact if incorrect: the reviewer would accept edits that break section ownership.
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
- **Q-005:** May the user accept a remark without a change?
  - Owner: Human
  - Blocking: NO
  - Answer: yes; when all remarks are accepted, the status becomes approved without a new review.
- **Q-006:** What is the status name for a code review with remarks?
  - Owner: Human
  - Blocking: NO
  - Answer: `CODE APPROVED WITH REMARKS`.
- **Q-007:** Does a fix after code-review remarks count toward the two fix rounds?
  - Owner: Human
  - Blocking: NO
  - Answer: yes.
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
Part 3 (review remarks): edit `review-feature-plan`, `plan-feature-request`, `review-feature-code`, `build-feature-request`, the template, `general/README.md`, and the project README so that:
- the plan review proposes `APPROVED`, `APPROVED WITH REMARKS`, or `REJECTED`; `APPROVED WITH CONDITIONS` is removed, and the review step no longer applies plan revisions itself (ASM-004). On `APPROVED WITH REMARKS`, `review-feature-plan` sets `PLAN APPROVED WITH REMARKS`, logs it, fills the §9 remarks table, and always asks the user to decide fix or accept per remark (only the user decides; the skill never decides on the user's behalf), recording the decision and where it will be resolved (for example `plan-feature-request`, §5); then the workflow resumes. All accepted: `PLAN APPROVED`, then the existing step 8 (log, document-only commit, start the build). Any fix: refer to `plan-feature-request`, or `add-feature-request` if §1, §2, or §6 change; `plan-feature-request` accepts `PLAN APPROVED WITH REMARKS` as a starting status; steps 7 and 8 of `review-feature-plan` are adjusted so they do not overwrite `PLAN APPROVED WITH REMARKS` (REQ-015);
- the code review proposes `APPROVED`, `APPROVED WITH REMARKS`, or `CHANGES REQUESTED`. On `APPROVED WITH REMARKS`, `review-feature-code` sets `CODE APPROVED WITH REMARKS`, logs it, fills the §11 remarks table, and always asks the user to decide fix or accept per remark (only the user decides; a planned interruption of the chain, allowed by REQ-012); then the workflow resumes. Step 4 treats `APPROVED WITH REMARKS` as a reason to ask the user. The decision and "Resolved in" are recorded in the §11 remarks table. All accepted: step 7 (`READY FOR PR`, log, commit the review results), then the pull request flow. Any fix: the status is not changed to `CHANGES REQUESTED`; only the fix-round check runs (below 2: increment and start `build-feature-request`; at 2: ask the user). `build-feature-request` accepts `CODE APPROVED WITH REMARKS`, sets `IN PROGRESS`, fixes only the remarks marked "fix", and sets `READY FOR CODE REVIEW` afterwards, followed by a new code review (REQ-016, user decision 2026-12-17);
- the "Resolved in" column is filled by the review skill when the user decides, so the planning and build steps do not edit §9 or §11 (section ownership stays intact);
- a new review of either kind first checks every remark marked "fix" in the remarks table and fills its "Re-review result" (REQ-017, REQ-018);
- `review-feature-code` tells the reviewer that updates to `implementation-plan.md` by the workflow skills in their own sections (as named in each skill's "Owns" row and the template's section comments) are expected and excluded from "no unrelated changes"; a change outside a skill's own sections is a finding. The template's DoD item says the same (REQ-019);
- the template status comment, `general/README.md`, and the project README show both new statuses; `WITH CONDITIONS` is removed from `general/` and the project README (REQ-020).

Bootstrap for part 3: the skills in the repository are the part 2 versions, so the next plan review already commits only this document at `PLAN APPROVED` and starts the build automatically (REQ-010, REQ-012). The plan review of part 3 itself still uses the old result names; that is expected.

- Fact: `origin` is `https://github.com/anniekvandijk/alpacamundo-angular-app.git`; local `updating-and-cleaning` is two commits ahead of `origin/updating-and-cleaning` (`git branch -vv`), so the base must be pushed before the pull request, or the pull request also shows those commits.
- Fact: the `gh` CLI is not installed; the pull request is opened with the GitHub tool available to the agent.
- Fact: parts 1 and 2 are committed (`43e5046` plan only, `36815e3` code); only this document is uncommitted, so the plan commit at the next `PLAN APPROVED` again precedes the first part 3 code commit (AC-010).
- Fact: the sandbox requires `git -c safe.directory=<repository>` for every git command, because the repository is owned by a different user ID; this changes no configuration.
- Assumption: ASM-003 (push and pull request allowed).
- Fact: `README.md:20-21` says "the user confirms every status change", which the unattended chain makes false; REQ-006 now allows changing it.
- Clarification for AC-012: the planned, human-observed verification in TASK-018 (the full portability rerun) is a planned test step, not a question; it is logged as such and not counted as a user question.

**Affected components**

- `.github/skills/general/add-feature-request/SKILL.md` (shared rules)
- `.github/skills/general/review-feature-plan/SKILL.md`
- `.github/skills/general/plan-feature-request/SKILL.md` (part 3: starting status)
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
- Review remarks without a new status ("any remark means not approved"): rejected by the user in favor of a visible status.
- Review remarks, conventional option (no remarks table, no re-check, no ownership check): not chosen; the user chose the ambitious option.
- Letting the planning and build steps fill "Resolved in": rejected because it breaks section ownership of §9 and §11.

**Risks and rollback**

- TASK-001 verified VS Code discovery only. The Copilot CLI is not tested, because the user does not use it yet.
- Push or pull request creation may be blocked (ASM-003). Mitigation: status stays `READY FOR PR`, the reason is reported, and the user opens the pull request manually.
- The unattended chain can make fixes without the user. Mitigation: at most two rounds, every fix is reviewed again, and the user checks the proposal before the pull request.
- The ownership check may flag shared fields too strictly (for example §6 evidence, written by the build). Mitigation: the reviewer uses each skill's "Owns" row and the "unless noted" section comments as the source.
- Removing `APPROVED WITH CONDITIONS` makes older documents (such as this one) use a result name that no longer exists. Mitigation: only `general/` and the project README are changed; existing documents keep their history.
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
- [x] **TASK-011:** Before build step 1 sets `IN PROGRESS`, and without a scope confirmation: if the plan commit at `PLAN APPROVED` is missing, make sure the status and §13 entry are written first, then commit only this document (`git commit -- docs/features/move-files/implementation-plan.md`) before any code commit.
  - Requirements: REQ-010
  - Component: repository
  - Verification: TEST-010
- [x] **TASK-012:** In the shared rules of `add-feature-request`, replace "Ask if unknown; never guess" with: a verified or user-reported family counts as confirmed; if the current session's family is unknown or differs from "Models", run the step in a subagent with the agreed model and log it in §13; if a previous step's family in §12 is missing or unknown, ask the user. In the "Models" section, replace "Offer to run the step in a subagent ... or let the user switch models" with that automatic subagent rule. In `review-feature-plan` and `review-feature-code`, replace step 1 (asking to confirm an unverified family) with a reference to that rule, and replace the stop on an empty Specification AI or Implementation AI row with asking the user for the family, per REQ-009; the status check stays.
  - Requirements: REQ-009
  - Component: three `SKILL.md` files
  - Verification: TEST-009
- [x] **TASK-013:** In `review-feature-plan`, step 8: set `PLAN APPROVED`, log it in §13, then commit only the document, and start `build-feature-request` automatically.
  - Requirements: REQ-010, REQ-012
  - Component: `review-feature-plan/SKILL.md`
  - Verification: TEST-010, TEST-012
- [x] **TASK-014:** In `build-feature-request`, remove the scope confirmation from step 1; in the hand-over, start `review-feature-code` automatically; after `CHANGES REQUESTED`, fix only the findings the implementer accepted, or that the user decided on if disputed (replacing "that the user agreed to fix"). The build does not edit §11.
  - Requirements: REQ-011, REQ-012
  - Component: `build-feature-request/SKILL.md`
  - Verification: TEST-011, TEST-012
- [x] **TASK-015:** In `review-feature-code`: add `→ PR OPENED` to the Status row. On `CHANGES REQUESTED`, first check "Fix rounds" in §11: if it is below 2, increment it and start `build-feature-request` automatically; if it is already 2, do not increment and ask the user. Change step 4 so that it asks the user only for a disputed finding (a deviation) or after two failed rounds; otherwise continue without the user. Replace step 7 (opening a pull request with the user's permission) with the flow below. On approval: fill §11, set `READY FOR PR`, log it in §13, commit the review results, and show the pull request proposal (title, six-part description, base; if the base is ahead of its remote, list those commits and state that approving also pushes them). After the user's approval: push the base if ahead, push the feature branch, open a normal pull request, record the link in §11, set `PR OPENED`, log it, commit the document, and push the feature branch; on failure keep `READY FOR PR` and report the reason.
  - Requirements: REQ-010, REQ-012, REQ-013
  - Component: `review-feature-code/SKILL.md`
  - Verification: TEST-010, TEST-012, TEST-013
- [x] **TASK-016:** Add `PR OPENED` and the chain to the template's status comment, add a "Fix rounds" field and `PR OPENED` to §11 of the template, and update the status flow and table in `general/README.md` and, in the project README, the feature workflow section's introductory sentence (`README.md:20-21`) and status table, describing the unattended chain.
  - Requirements: REQ-005, REQ-006, REQ-012, REQ-014
  - Component: template, two READMEs
  - Verification: TEST-005, TEST-006, TEST-014
- [x] **TASK-017:** Commit the code changes on `feature/move-files`, then rerun TEST-001, TEST-002, TEST-004 to TEST-006, and TEST-008 to TEST-014 in this repository. TEST-003 is not rerun: part 2 moves nothing, and TEST-007 in TASK-018 checks discovery of the edited skills.
  - Requirements: REQ-001, REQ-002, REQ-004 to REQ-006, REQ-009 to REQ-014
  - Component: repository
  - Verification: the listed tests
- [x] **TASK-018:** (Runs after TASK-026.) Portability rerun: copy the edited `general/` into an empty `.github/skills/` of a new git repository in `$env:TEMP\move-files-portability-3`, which the user opens in VS Code, and run a "hello" feature through the new chain up to `READY FOR PR`, declining the pull request (no remote). Then remove the temporary repositories, including `move-files-spike`, `move-files-portability`, and `move-files-portability-2`.
  - Requirements: REQ-007, REQ-008
  - Component: disposable receiving repository
  - Verification: TEST-007
- [x] **TASK-019:** (Runs last.) Check that each changed file's name still reflects its contents.
  - Requirements: all
  - Component: all changed files
  - Verification: review of the changed-file list
- [x] **TASK-020:** In `review-feature-plan`: change the Status row to `READY FOR PLAN REVIEW` → `PLAN APPROVED`, `PLAN APPROVED WITH REMARKS`, or `PLAN REJECTED`; change the proposed results to `APPROVED`, `APPROVED WITH REMARKS`, or `REJECTED`; replace step 6 (the plan author applying condition revisions) with: on `APPROVED WITH REMARKS`, set `PLAN APPROVED WITH REMARKS`, log it, fill the §9 remarks table, and always ask the user to decide fix or accept per remark (only the user decides), recording the decision and "Resolved in"; all accepted → `PLAN APPROVED` (step 8); any fix → refer to `plan-feature-request` (or `add-feature-request` if §1, §2, or §6 change). In step 7, replace "conditions and decisions" with the remarks table; in step 8, make sure `PLAN APPROVED WITH REMARKS` is not overwritten by `PLAN REJECTED` or `READY FOR PLAN REVIEW`. Add to step 4: if the remarks table has remarks marked "fix", the reviewer checks each first and the skill fills "Re-review result".
  - Requirements: REQ-015, REQ-018
  - Component: `review-feature-plan/SKILL.md`
  - Verification: TEST-015, TEST-018
- [x] **TASK-021:** In `plan-feature-request`: accept `PLAN APPROVED WITH REMARKS` as a starting status (Status row and stop rule), and revise §4–§8 for the remarks marked "fix".
  - Requirements: REQ-015
  - Component: `plan-feature-request/SKILL.md`
  - Verification: TEST-015
- [x] **TASK-022:** In `review-feature-code`: add `CODE APPROVED WITH REMARKS` to the Status row; change the proposed results to `APPROVED`, `APPROVED WITH REMARKS`, or `CHANGES REQUESTED`; on `APPROVED WITH REMARKS`, set `CODE APPROVED WITH REMARKS`, log it, fill the §11 remarks table, and always ask the user to decide fix or accept per remark (only the user decides), recording the decision and "Resolved in"; add `APPROVED WITH REMARKS` to the reasons in step 4 for asking the user; all accepted → step 7 (`READY FOR PR`, log, commit the review results), then step 8; any fix → only the fix-round check of step 6, without setting `CHANGES REQUESTED`; the build then sets `IN PROGRESS` and afterwards `READY FOR CODE REVIEW`. In step 3: the reviewer first checks every remark marked "fix" and the skill fills "Re-review result"; updates to `implementation-plan.md` by the workflow skills in their own sections are expected and excluded from "no unrelated changes"; a change outside a skill's own sections is a finding.
  - Requirements: REQ-016, REQ-018, REQ-019
  - Component: `review-feature-code/SKILL.md`
  - Verification: TEST-016, TEST-018, TEST-019
- [x] **TASK-023:** In `build-feature-request`: accept `CODE APPROVED WITH REMARKS` as a starting status (Status row and stop rule); after it, set `IN PROGRESS` as usual, the scope is the remarks marked "fix" in §11, and the hand-over sets `READY FOR CODE REVIEW`. In step 2, remove "and handle the review conditions marked for the build".
  - Requirements: REQ-016
  - Component: `build-feature-request/SKILL.md`
  - Verification: TEST-016
- [x] **TASK-024:** In the template: add both statuses to the status comment; change the §9 result to `[APPROVED / APPROVED WITH REMARKS / REJECTED]` and replace "Conditions and user decisions" with a remarks table; add a remarks table to §11 and change its result to `[APPROVED / APPROVED WITH REMARKS / CHANGES REQUESTED]`; both tables have the columns ID, Remark, Decision (fix / accept), Resolved in, Re-review result; change the DoD item to "no unrelated changes (workflow updates to this document in each skill's own sections are expected)"; in the status comment, name a decision on code-review remarks as a reason the chain asks the user; in the §10 implementation notes placeholder, remove "and review conditions handled".
  - Requirements: REQ-017, REQ-019, REQ-020
  - Component: template
  - Verification: TEST-017, TEST-019, TEST-020
- [x] **TASK-025:** Add both statuses to the status flow and table in `general/README.md`, and to rows 3 and 5 of the feature workflow table in the project README; add "a decision on code-review remarks" to the `general/README.md` sentence on when the user is asked; search `general/` and `README.md` for `WITH CONDITIONS` and remove what remains.
  - Requirements: REQ-005, REQ-006, REQ-020
  - Component: two READMEs
  - Verification: TEST-005, TEST-006, TEST-020
- [x] **TASK-026:** Commit the part 3 code changes on `feature/move-files` (not this document), then rerun TEST-001, TEST-002, TEST-004 to TEST-006, and TEST-008 to TEST-020.
  - Requirements: REQ-001, REQ-002, REQ-004 to REQ-006, REQ-009 to REQ-020
  - Component: repository
  - Verification: the listed tests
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
- [x] **AC-005:** `general/README.md` names all five workflow skills, with a short description of each, the status flow, and exactly one version line in the form `Version: <major>.<minor>.<patch>`, starting at `1.0.0`; it covers no other topics, such as installation or project conventions.
  - Requirement: REQ-005
  - Verification: TEST-005
  - Evidence: Passed (TEST-005, 2026-12-17, after `fca6241`): `general/README.md` lists the five skills with descriptions, the status flow with `PR OPENED` and both remark statuses; exactly one line `Version: 1.0.0`.
- [x] **AC-006:** Every relative link in the project README points to an existing file, and `git diff README.md` shows only changed link paths and changes in the feature workflow section (the introductory sentence and the status table).
  - Requirement: REQ-006
  - Verification: TEST-006
  - Evidence: Passed (TEST-006, 2026-12-17, after `fca6241`): all 10 relative links in `README.md` resolve; `git diff updating-and-cleaning -- README.md` shows only the four link paths, the introductory sentence, and rows 3 and 5 of the feature workflow table.
- [x] **AC-007:** In a disposable repository with an empty `.github/skills/` and a copy of `general/`, all five skills are discovered, a test feature "hello.txt" runs through the workflow to `READY FOR PR`, and a case-insensitive search of the copy for `alpacamundo` and `src/app` finds nothing.
  - Requirement: REQ-007
  - Verification: TEST-007
  - Evidence: Passed (TEST-007, 2026-12-17, human-observed plus checks): in `%TEMP%\move-files-portability-3` with a copy of `general/` after `fca6241`, the user saw all five skills, and the feature `create-hello-txt-with-hello-world` reached `READY FOR PR` (plan review and code review `APPROVED WITH REMARKS`, remarks decided by the user, pull request declined); commits `85b5a6c` (plan), `7299b28` (code), `d7b6590`, `e1b0b80` (review); `hello.txt` contains "Hello, world!"; a search of the copy for `alpacamundo` and `src/app` found 0 matches. The "fix" route for remarks was not exercised (all remarks accepted).
- [x] **AC-008:** In that test, the implementation plan is at `docs/features/<name>/implementation-plan.md` in the receiving repository.
  - Requirement: REQ-008
  - Verification: TEST-007
  - Evidence: Passed (TEST-007, 2026-12-17): `docs/features/create-hello-txt-with-hello-world/implementation-plan.md` existed in the receiving repository.

- [x] **AC-009:** The shared rules in `add-feature-request` state that a user-reported model family counts as confirmed; that if the current session's family is unknown or differs from "Models", the step runs in a subagent with the agreed model, logged in §13; and that if a previous step's family in §12 is missing or unknown, the user is asked. `review-feature-plan` and `review-feature-code` no longer ask to confirm a user-reported family.
  - Requirement: REQ-009
  - Verification: TEST-009
  - Evidence: Passed (TEST-009, 2026-12-17, after `fca6241`): the shared rules contain the confirmed, subagent, and ask-the-user rules (4 matches); the only old-pattern match is the unrelated "Ask the user to confirm or revise" in the specification step; neither review skill stops on an empty row.
- [x] **AC-010:** `review-feature-plan` commits the plan document at `PLAN APPROVED`, and `review-feature-code` describes committing the review results before the pull request; in this feature's history, a plan commit precedes the first code commit.
  - Requirement: REQ-010
  - Verification: TEST-010
  - Evidence: Passed (TEST-010, 2026-12-17): `review-feature-plan` step 8 logs, then commits only the document; `review-feature-code` step 8 commits the review results; plan-only commits precede code commits: `43e5046` before `36815e3`, and `5ed355d` (only this document) before `fca6241`.
- [x] **AC-011:** `build-feature-request` contains no scope-confirmation step.
  - Requirement: REQ-011
  - Verification: TEST-011
  - Evidence: Passed (TEST-011, 2026-12-17): 0 matches for "Confirm the scope" in `build-feature-request`.
- [x] **AC-012:** The skills describe the unattended chain from `PLAN APPROVED` to `READY FOR PR`, with at most two fix rounds; in this feature's §13, no user question is logged between `PLAN APPROVED` and `READY FOR CODE REVIEW` except for a deviation or a decision on review remarks.
  - Requirement: REQ-012
  - Verification: TEST-012
  - Evidence: Passed (TEST-012, 2026-12-17, re-verified): the three chain skills describe the automatic hand-overs, the check-before-increment two-round limit, and the remark decisions; §13 from the latest `PLAN APPROVED` (`5ed355d`) to `READY FOR CODE REVIEW` has no user question other than the planned TEST-007 step.
- [x] **AC-013:** `review-feature-code` describes the pull request proposal (title in the form `<Feature title> (FEAT-<feature-name>)`, the six description parts, and the base) and the steps after approval (push, open a normal pull request, record the link in §11, and set `PR OPENED`, falling back to `READY FOR PR` if that fails).
  - Requirement: REQ-013
  - Verification: TEST-013
  - Evidence: Passed (TEST-013, 2026-12-17, after `fca6241`): `review-feature-code` steps 9 and 10 describe the title format, the six description parts, the base with ahead-commit disclosure, push, normal pull request, link, `PR OPENED`, and the fallback (6 matches).
- [x] **AC-014:** The template, `general/README.md`, and the project README all show `PR OPENED` in the status flow and describe the unattended chain.
  - Requirement: REQ-014
  - Verification: TEST-014
  - Evidence: Passed (TEST-014, 2026-12-17, after `fca6241`): `PR OPENED` found in the template (3), `general/README.md` (2), and `README.md` (1); all three describe the chain; "confirms every status" no longer appears in `README.md`.
- [x] **AC-015:** `review-feature-plan` names the results `APPROVED`, `APPROVED WITH REMARKS`, and `REJECTED` and the status `PLAN APPROVED WITH REMARKS`, and describes the user's decision per remark, all accepted → `PLAN APPROVED`, and any fix → `plan-feature-request` (or `add-feature-request` if §1, §2, or §6 change) followed by a new review; `plan-feature-request` accepts `PLAN APPROVED WITH REMARKS` as a starting status.
  - Requirement: REQ-015
  - Verification: TEST-015
  - Evidence: Passed (TEST-015, 2026-12-17): `review-feature-plan` names the three results and `PLAN APPROVED WITH REMARKS`, always asks the user per remark, all accepted → `PLAN APPROVED`, any fix → `plan-feature-request` or `add-feature-request` and a new review, and step 8 does not overwrite the remark status; `plan-feature-request` accepts `PLAN APPROVED WITH REMARKS` (Status row and stop rule). Observed in TEST-007: `PLAN APPROVED WITH REMARKS` with R-001 to R-004 decided by the user.
- [x] **AC-016:** `review-feature-code` names the results `APPROVED`, `APPROVED WITH REMARKS`, and `CHANGES REQUESTED` and the status `CODE APPROVED WITH REMARKS`, and describes the user's decision per remark, all accepted → `READY FOR PR`, and any fix → a fix round that increments "Fix rounds" followed by a new code review; `build-feature-request` accepts `CODE APPROVED WITH REMARKS` as a starting status.
  - Requirement: REQ-016
  - Verification: TEST-016
  - Evidence: Passed (TEST-016, 2026-12-17): `review-feature-code` names the three results and `CODE APPROVED WITH REMARKS`, always asks the user per remark, all accepted → step 8 (`READY FOR PR`), any fix → no `CHANGES REQUESTED`, the "Fix rounds" check, then the build sets `IN PROGRESS` and `READY FOR CODE REVIEW`; `build-feature-request` accepts `CODE APPROVED WITH REMARKS` (Status row, stop rule, scope). Observed in TEST-007: `CODE APPROVED WITH REMARKS` → `READY FOR PR` after the user's decisions.
- [x] **AC-017:** The template contains, in both §9 and §11, a remarks table with the columns ID, remark, decision (fix or accept), resolved in, and re-review result.
  - Requirement: REQ-017
  - Verification: TEST-017
  - Evidence: Passed (TEST-017, 2026-12-17): the header `| ID | Remark | Decision (fix / accept) | Resolved in | Re-review result |` appears in the template at line 213 (§9) and line 273 (§11).
- [x] **AC-018:** Both review skills instruct a new review to check every remark marked "fix" and fill in its re-review result.
  - Requirement: REQ-018
  - Verification: TEST-018
  - Evidence: Passed (TEST-018, 2026-12-17): `review-feature-plan` step 4 and `review-feature-code` step 3 instruct checking every remark marked "fix" and filling "Re-review result".
- [x] **AC-019:** `review-feature-code` states that plan updates by the workflow skills in their own sections are expected, the Definition of Done item "no unrelated changes" excludes them, and a change outside a skill's own sections is a finding.
  - Requirement: REQ-019
  - Verification: TEST-019
  - Evidence: Passed (TEST-019, 2026-12-17): `review-feature-code` step 3 states that plan updates in each skill's own sections are expected and not unrelated changes, and that a change outside a skill's own sections is a finding; the template DoD item names the exception. Observed in TEST-007: the DoD item "no unrelated changes" passed with plan updates present.
- [x] **AC-020:** A search for `PLAN APPROVED WITH REMARKS` and `CODE APPROVED WITH REMARKS` finds both in the template, `general/README.md`, and `README.md`; a search for `WITH CONDITIONS` in `general/` and `README.md` finds nothing.
  - Requirement: REQ-020
  - Verification: TEST-020
  - Evidence: Passed (TEST-020, 2026-12-17): both statuses found in the template, `general/README.md`, and `README.md` (3 files each); 0 matches for `WITH CONDITIONS` in `.github/skills/general` and `README.md`.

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
| TEST-007 | End-to-end | In `$env:TEMP\move-files-portability-3` with an empty `.github/skills/` and a copy of the edited `general/`: all five skills appear; a "hello" feature reaches `READY FOR PR` through the new chain; `docs/features/<name>/implementation-plan.md` exists; a case-insensitive search of the copy for `alpacamundo` and `src/app` finds nothing. | AC-007, AC-008 | Search: yes. Workflow run: no, human-observed; recorded output and the resulting document as evidence |
| TEST-008 | Regression | `npm run build -- --configuration development` passes (run with `npm.cmd` in the sandbox). | AC-002 | Yes |
| TEST-009 | Manual (script) | `add-feature-request` contains the user-reported rule, the automatic subagent rule for an unknown or different current-session family, and the rule to ask the user for a missing or unknown previous-step family; the "Models" section no longer offers the user a choice; neither review skill asks to confirm a user-reported family. | AC-009 | Yes |
| TEST-010 | Manual (script) | `review-feature-plan` contains the status → log → document-only commit order at `PLAN APPROVED`; `review-feature-code` describes committing the review results before the pull request; `git log --oneline` on `feature/move-files` shows a plan-only commit before the first code commit. | AC-010 | Yes |
| TEST-011 | Manual (script) | A search of `build-feature-request` finds no scope-confirmation step. | AC-011 | Yes |
| TEST-012 | Manual | Read the three chain skills for the automatic hand-overs and the two-round limit (counted in §11 by `review-feature-code`); read this feature's §13 between `PLAN APPROVED` and `READY FOR CODE REVIEW` for user questions other than deviations, decisions on review remarks, and planned human-observed tests; for part 3, the window starts at the latest `PLAN APPROVED`. | AC-012 | Yes (by reading) |
| TEST-013 | Manual | Read `review-feature-code` for the pull request proposal (title format `<Feature title> (FEAT-<feature-name>)`, the six description parts, the base, and the disclosure of base commits that will be pushed) and the post-approval steps (push, normal pull request, link in §11, `PR OPENED`, log, commit, push; fallback to `READY FOR PR` with a reason). | AC-013 | Yes (by reading) |
| TEST-014 | Manual (script) | A search for `PR OPENED` finds it in the template, `general/README.md`, and `README.md`; reading those three files shows a description of the unattended chain, and `README.md` no longer says that the user confirms every status change. | AC-014 | Yes |
| TEST-015 | Manual (script) | Read `review-feature-plan`: the three results, `PLAN APPROVED WITH REMARKS`, the decision per remark, all accepted → `PLAN APPROVED`, any fix → `plan-feature-request` or `add-feature-request` and a new review; `plan-feature-request` Status row and stop rule include `PLAN APPROVED WITH REMARKS`. | AC-015 | Yes |
| TEST-016 | Manual (script) | Read `review-feature-code`: the three results, `CODE APPROVED WITH REMARKS`, the decision per remark, all accepted → `READY FOR PR`, any fix → fix round incrementing "Fix rounds" and a new review; `build-feature-request` Status row and stop rule include `CODE APPROVED WITH REMARKS`. | AC-016 | Yes |
| TEST-017 | Manual (script) | A search of the template finds the remarks table header (ID, Remark, Decision, Resolved in, Re-review result) once in §9 and once in §11. | AC-017 | Yes |
| TEST-018 | Manual (script) | Both review skills contain the instruction to check every remark marked "fix" and fill "Re-review result". | AC-018 | Yes |
| TEST-019 | Manual (script) | `review-feature-code` contains the expected-plan-updates rule and the outside-own-sections finding; the template DoD item mentions the exception. | AC-019 | Yes |
| TEST-020 | Manual (script) | A search finds `PLAN APPROVED WITH REMARKS` and `CODE APPROVED WITH REMARKS` in the template, `general/README.md`, and `README.md`; a search for `WITH CONDITIONS` in `.github/skills/general` and `README.md` finds 0 matches. | AC-020 | Yes |

**Test requirements**

- Every acceptance criterion is covered.
- Existing functionality must not regress.
- Tests are repeatable.

## 8. Traceability

<!-- Owner: plan-feature-request -->

| Requirement | Task | Acceptance criteria | Test |
| --- | --- | --- | --- |
| REQ-001 | TASK-003, TASK-009, TASK-017, TASK-026 | AC-001 | TEST-001 |
| REQ-002 | TASK-004, TASK-009, TASK-017, TASK-026 | AC-002 | TEST-002, TEST-008 |
| REQ-003 | TASK-001, TASK-009 | AC-003 | TEST-003 |
| REQ-004 | TASK-005, TASK-008, TASK-009, TASK-017, TASK-026 | AC-004 | TEST-004 |
| REQ-005 | TASK-006, TASK-016, TASK-017, TASK-025, TASK-026 | AC-005 | TEST-005 |
| REQ-006 | TASK-002, TASK-007, TASK-008, TASK-016, TASK-017, TASK-025, TASK-026 | AC-006 | TEST-006 |
| REQ-007 | TASK-005, TASK-010, TASK-018 | AC-007 | TEST-007 |
| REQ-008 | TASK-005, TASK-010, TASK-018 | AC-008 | TEST-007 |
| REQ-009 | TASK-012, TASK-017, TASK-026 | AC-009 | TEST-009 |
| REQ-010 | TASK-011, TASK-013, TASK-015, TASK-017, TASK-026 | AC-010 | TEST-010 |
| REQ-011 | TASK-014, TASK-017, TASK-026 | AC-011 | TEST-011 |
| REQ-012 | TASK-013, TASK-014, TASK-015, TASK-016, TASK-017, TASK-026 | AC-012 | TEST-012 |
| REQ-013 | TASK-015, TASK-017, TASK-026 | AC-013 | TEST-013 |
| REQ-014 | TASK-016, TASK-017, TASK-026 | AC-014 | TEST-014 |
| REQ-015 | TASK-020, TASK-021, TASK-026 | AC-015 | TEST-015 |
| REQ-016 | TASK-022, TASK-023, TASK-026 | AC-016 | TEST-016 |
| REQ-017 | TASK-024, TASK-026 | AC-017 | TEST-017 |
| REQ-018 | TASK-020, TASK-022, TASK-026 | AC-018 | TEST-018 |
| REQ-019 | TASK-022, TASK-024, TASK-026 | AC-019 | TEST-019 |
| REQ-020 | TASK-024, TASK-025, TASK-026 | AC-020 | TEST-020 |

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
- [x] Technical approach is appropriate. (Concerns resolved: §4 component list restored; both review skills' existing steps reconciled with the remark statuses.)
- [x] Alternatives have been considered.
- [x] Assumptions are documented.
- [x] Dependencies are identified.
- [x] Tasks are sufficiently detailed. (Concerns resolved: TASK-020, TASK-022 to TASK-025 revised.)
- [x] Acceptance criteria are measurable.
- [x] Testing strategy provides sufficient coverage. (Concern resolved: TEST-007 and TEST-012 aligned.)
- [x] Traceability is complete. (Concern resolved: TASK-026 added to the missing §8 rows.)
- [x] Security and regression risks are addressed.

**Review result:** APPROVED WITH CONDITIONS

**Review findings:**
1. Major: TASK-022 left `review-feature-code` steps 4, 6, and 7 in conflict with `CODE APPROVED WITH REMARKS`: step 4 would not ask the user, step 6 would overwrite the status with `CHANGES REQUESTED`, and "all accepted" skipped the step 7 commit; the §11 decision and "Resolved in" were not recorded.
2. Major: TASK-020 left `review-feature-plan` steps 7 ("conditions and decisions") and 8 able to overwrite `PLAN APPROVED WITH REMARKS` with `PLAN REJECTED` or `READY FOR PLAN REVIEW`.
3. Minor: stale "review conditions" wording in `build-feature-request/SKILL.md:33` and the template (§10 notes placeholder) was not removed.
4. Minor: the `general/README.md` sentence on when the user is asked omits code-review remarks.
5. Minor: the §4 "Affected components" list was corrupted (two skill paths missing).
6. Minor: TEST-007 still named `move-files-portability-2`; TEST-012 said "the second `PLAN APPROVED`"; TASK-026 was missing from eight §8 rows; two headings were joined to table rows.
- Strongest reason the plan might fail: implemented literally, TASK-020 and TASK-022 leave conflicting rules, so remark statuses are overwritten or the chain does not ask the user, breaking REQ-012, REQ-015, and REQ-016.

**Plan author's response:**
This planning session (Anthropic Claude, `claude-opus-5.5`; verified) checked the evidence and accepted all six findings; findings 5 and 6 (corrupted list and joined headings) were caused by its own editing script.

**Conditions and user decisions:**
- Condition 1 (finding 1): user decision 2026-12-17, with the user's own route: on `APPROVED WITH REMARKS` the status becomes `CODE APPROVED WITH REMARKS`, and the user is always asked per remark whether it needs a fix (only the user decides); a remark marked "fix" does not lead to `CHANGES REQUESTED`: the build sets `IN PROGRESS`, then `READY FOR CODE REVIEW` after the fix, followed by a new code review; the fix round counts toward the two. All accepted: step 7, then the pull request flow. Resolved in §4 and TASK-022, TASK-023.
- Condition 2 (finding 2): user decision 2026-12-17: steps 7 and 8 of `review-feature-plan` must not overwrite `PLAN APPROVED WITH REMARKS`; the user is always asked per remark, then the workflow resumes. Resolved in §4 and TASK-020.
- Findings 3 to 6 (not conditions): user decision 2026-12-17: include; resolved in TASK-023 to TASK-025, §4, §7, and §8.
## 10. Implementation & Verification

<!-- Owner: build-feature-request -->

**Implementation**

- [x] Implementation started (requires approval).
- [x] All tasks completed.
- [x] No unrelated changes introduced.

**Verification**

- [x] All automated tests passed.
- [x] All acceptance criteria verified.
- [x] No unresolved critical issues.
- [x] Documentation updated.

**Implementation notes:**
TASK-001 to TASK-010 completed on `feature/move-files` (commit `bb304b1` plus uncommitted moves): eleven skills moved with `git mv`, the template moved to `general/add-feature-request/assets/`, `general/README.md` added, four README links updated. The spike folder `%TEMP%\move-files-spike` could not be removed while open in VS Code. Deviation 2026-12-17: during TASK-010 the user found four workflow improvements (model confirmation, baseline commits, no build scope confirmation, automatic code review and `PR OPENED`) and chose to include them in this feature; this changes §1 and §2, so the request returned to `DRAFT`. Part 2 (2026-12-17): TASK-011 plan-only commit `43e5046`; TASK-012 to TASK-016 edited the four skills, the template, and both READMEs; TASK-017 code commit `36815e3` (including the part 1 moves) and TEST-001, TEST-002, TEST-004 to TEST-006, and TEST-008 to TEST-014 passed (`npm run build -- --configuration development` exit 0). TASK-018 (TEST-007) in `%TEMP%\move-files-portability-2`: the user saw all five skills (screenshot) and the "hello" feature reached `READY FOR PR`; temporary repositories not yet removed. Deviation 2026-12-17: from the portability run, the user asked for (1) a separate status for a review approved with remarks (`PLAN APPROVED WITH REMARKS`, and an equivalent for the code review), decided by the user, after which the plan is adjusted (or `DRAFT` if §1, §2, or §6 change) and reviewed again; and (2) the code review must expect updates to `implementation-plan.md`, because every step updates it. The user chose to include these in this feature; this changes §1, §2, and §6, so the request returned to `DRAFT`. Part 3 (2026-12-17): plan commit `5ed355d`; TASK-020 to TASK-025 edited `review-feature-plan`, `plan-feature-request`, `review-feature-code`, `build-feature-request`, the template (remark statuses, remarks tables in §9 and §11, DoD exception, removed "review conditions"), and both READMEs; TASK-026 code commit `fca6241`; TEST-001, TEST-002, TEST-004 to TEST-006, and TEST-008 to TEST-020 passed (`npm run build -- --configuration development` exit 0). Small correction during the build: an extra `CODE APPROVED WITH REMARKS` option in the template's §11 "Final status" was removed again because it was not planned. TASK-018: the first report of the `move-files-portability-3` run did not match the repository (status `SPECIFIED`); the user continued the run, and it then reached `READY FOR PR` (evidence in AC-007). Temporary repositories `move-files-spike`, `move-files-portability`, and `move-files-portability-2` were removed; `move-files-portability-3` is emptied but the folder itself is locked by an open VS Code window. TASK-019: the changed files (four `SKILL.md` files, the template, two READMEs) still match their names. Fix round 1 (2026-12-17): R-001: removed the stray `, TASK-026` from eight §2 requirement texts (restored exactly to the agreed text of `43e5046`) and added TASK-026 to the same eight §8 rows (17 rows now list TASK-026, matching TASK-026); this corrects an editing error outside the build's own sections, by the user's decision. R-002: `review-feature-plan` step 6 "Any fix" now completes step 7 before referring the user on; commit `fffcd9d`. TEST-001, TEST-004, TEST-015, TEST-018, and TEST-020 rerun and pass.

## 11. Code Review & Definition of Done

<!-- Owner: review-feature-code. The reviewer is from a different model
family than the Implementation AI. It may run tests and builds but does not
modify files. A pull request is opened only after approval. -->

**Definition of Done**

- [x] All tasks are completed and all acceptance criteria are verified with
  evidence.
- [x] The reviewer reran the tests independently, and they pass.
- [x] No regressions: existing tests, build, and lint pass.
- [x] Security checked: no secrets, safe input handling, no vulnerable
  dependencies.
- [x] The code follows project conventions, with no unrelated changes. (R-001 resolved in fix round 1.)
- [x] Documentation is updated, and file names reflect their contents.
- [x] The implementation plan is complete: no placeholders, full
  traceability, and an up-to-date decision log. (R-001 resolved in fix round 1.)

**Independent test results:**
Reviewer: Google Gemini (`gemini-4-neon`), 2026-12-17, on `feature/move-files` (commits up to `fca6241` plus the uncommitted build updates to this document), Windows PowerShell.
- TEST-001, TEST-002, TEST-004, TEST-005, TEST-006: pass (`Get-ChildItem`, `Test-Path`, `git grep`, link script, `git diff updating-and-cleaning...HEAD -- README.md`).
- TEST-003 and TEST-007 (human-observed): recorded evidence judged sufficient; all 11 `name:` fields match their directories; 0 matches for `alpacamundo|src/app` in `general/`.
- TEST-008: `npm.cmd run build -- --configuration development`, exit 0.
- Lint: `npm.cmd run lint`, 0 errors, 16 pre-existing warnings in `src/app/` (no `src/` files changed); the process did not exit by itself and was stopped after the summary.
- TEST-009 to TEST-020: pass (scripts and reading of the five skills, the template, and both READMEs; plan-only commits `43e5046` before `36815e3` and `5ed355d` before `fca6241`).

**Review findings:**
1. R-001, Major: commit `5ed355d` appended `, TASK-026` to the requirement text of eight §2 rows (REQ-001, REQ-002, REQ-004, REQ-009, REQ-010, REQ-011, REQ-013, REQ-014; `implementation-plan.md` lines 89 to 102) instead of the §8 rows, so §8 still misses TASK-026 for those requirements although §9 says it was added. Breaks §2 ownership and full traceability.
2. R-002, Minor: in `review-feature-plan/SKILL.md` step 6, the "Any fix" branch does not say to complete step 7 (§9, header Reviewer, Review AI row) before referring the user on, unlike "All accepted" (`SKILL.md:54-59`).
- No regressions, security issues, or file-name issues; the build's updates to this document stayed within its own sections.

Review 2 (after fix round 1), Google Gemini (`gemini-4-neon`), 2026-12-17: R-001 and R-002 resolved; no new findings. The R-001 restoration of §2 to its agreed text was judged acceptable (user-authorized, logged). Reran TEST-001, TEST-002, TEST-004 to TEST-006, and TEST-008 to TEST-020: all pass; `npm.cmd run build -- --configuration development` exit 0; `npm.cmd run lint` exit 0 (0 errors, 16 pre-existing warnings); 0 matches for `alpacamundo|src/app` in `general/`.

**Implementer's response:**
The build session (Anthropic Claude, `claude-opus-5.5`; verified) checked both remarks and accepts them. R-001 was caused by its own editing script during the plan revision (the regex matched the first table with the REQ rows, §2, instead of §8).

**Remarks:**
<!-- Only the user decides fix or accept. A new review fills in the
re-review result for every remark marked "fix". -->

| ID | Remark | Decision (fix / accept) | Resolved in | Re-review result |
| --- | --- | --- | --- | --- |
| R-001 | Remove `, TASK-026` from eight §2 requirement texts and add TASK-026 to the same eight §8 rows. | fix (user, 2026-12-17) | `build-feature-request`, fix round 1: §2 requirement texts restored and §8 rows corrected (correction of an editing error, by the user's decision) | Resolved (review 2: §2 texts match `43e5046`; TASK-026 in all 17 §8 rows) |
| R-002 | `review-feature-plan` step 6, "Any fix": also complete step 7 before referring the user on. | fix (user, 2026-12-17) | `build-feature-request`, fix round 1: `review-feature-plan/SKILL.md` step 6 | Resolved (review 2: commit `fffcd9d`, `SKILL.md:53-55`) |

**Review result:** APPROVED (review 2; review 1: APPROVED WITH REMARKS)

**Fix rounds:** 1 (at most two automatic rounds)

**Final status:** PR OPENED

**Pull request:** [#38](https://github.com/anniekvandijk/alpacamundo-angular-app/pull/38), opened by the user on 2026-12-17 (title "Feature/move files"; proposed: `Move files (FEAT-move-files)`).
## 12. Approval

<!-- Each skill fills its own row. Model families are marked verified or
user-reported. -->

| Role | Name / Agent | Decision | Date |
| --- | --- | --- | --- |
| Specification AI | Anthropic Claude (`claude-opus-5.5`; verified by the runtime) | Plan extended for part 3 (review remarks); agreed by the user | 2026-12-17 |
| Review AI | Google Gemini (`gemini-4-neon`; verified by the runtime) | APPROVED WITH CONDITIONS (part 3); conditions resolved in the plan | 2026-12-17 |
| Human reviewer | User (@anniekvandijk-gt) | Approved the conditions (with the user's route for condition 1) and building | 2026-12-17 |
| Implementation AI | Anthropic Claude (`claude-opus-5.5`; verified by the runtime) | Built and verified parts 1 to 3 and fix round 1 (R-001, R-002); ready for code review | 2026-12-17 |
| Code Review AI | Google Gemini (`gemini-4-neon`; verified by the runtime) | APPROVED (review 2, after fix round 1 for R-001 and R-002) | 2026-12-17 |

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
- 2026-12-17 — build-feature-request — Status `PLAN APPROVED` → `IN PROGRESS` without scope confirmation (bootstrap, §4). Implementation model: Anthropic Claude (`claude-opus-5.5`; verified). TASK-011 plan-only commit `43e5046`; TASK-012 to TASK-017 done, code commit `36815e3`; AC-009 to AC-014 passed with evidence in §6. TASK-018 (planned human-observed TEST-007): all five skills visible and the "hello" feature reached `READY FOR PR`.
- 2026-12-17 — build-feature-request — Deviation from the portability run: the user asked for a separate "approved with remarks" status for plan review (`PLAN APPROVED WITH REMARKS`) and code review, decided by the user and followed by adjustment (planning, or `DRAFT` if §1, §2, or §6 change) and a new review; and for the code review to expect updates to `implementation-plan.md`. The user chose to include them in this feature. This changes §1, §2, and §6, so status `IN PROGRESS` → `DRAFT`; back to `add-feature-request`. TASK-018 stays open; the portability test must be rerun.
- 2026-12-17 — add-feature-request — Specification extended for the review-remarks deviation. Premise checked; direction: a separate "approved with remarks" status for both reviews. Q-005 to Q-007 answered (accept without change allowed; `CODE APPROVED WITH REMARKS`; fixes count toward the two rounds). ASM-004 to ASM-006 confirmed. Approach: ambitious (remarks table, re-check of fixed remarks, section-ownership check). Added REQ-015 to REQ-020 and AC-015 to AC-020; REQ-012 and AC-012 now also allow a decision on review remarks, so AC-012 must be re-verified. The user explicitly agreed to §1, §2, and §6; no blocking questions. Status `DRAFT` → `SPECIFIED`.
- 2026-12-17 — plan-feature-request — Plan extended for REQ-015 to REQ-020 (part 3, review remarks): §4 part 3 and bootstrap added, facts and risks updated; TASK-020 to TASK-026 added; TASK-018 now uses `move-files-portability-3` and runs after TASK-026; TEST-015 to TEST-020 added and TEST-012 updated; §8 extended. TASK-001 to TASK-017 stay ticked. The user agreed to the plan. Status `SPECIFIED` → `READY FOR PLAN REVIEW`.
- 2026-12-17 — review-feature-plan — Fourth independent review by Google Gemini (`gemini-4-neon`; verified), for part 3: APPROVED WITH CONDITIONS, six findings. The plan author (this planning session, `claude-opus-5.5`; verified) accepted all six. The user approved condition 1 with their own route (always ask the user per remark; a fix goes `IN PROGRESS` → `READY FOR CODE REVIEW`, not `CHANGES REQUESTED`), condition 2, and findings 3 to 6, all resolved in §4, §5, §7, and §8, and explicitly approved building. Status `READY FOR PLAN REVIEW` → `PLAN APPROVED`.
- 2026-12-17 — build-feature-request — Status `PLAN APPROVED` → `IN PROGRESS`, started automatically after the plan commit `5ed355d`; no scope confirmation. Scope: TASK-020 to TASK-026, then TASK-018 and TASK-019. Implementation model: Anthropic Claude (`claude-opus-5.5`; verified).
- 2026-12-17 — build-feature-request — TASK-018 to TASK-026 done; code commit `fca6241`; AC-005 to AC-020 passed with evidence in §6 (AC-012 re-verified), REQ-005 to REQ-020 set to `DONE`. TEST-007 (planned, human-observed): the first report did not match the repository, the user continued the run, and it reached `READY FOR PR` with both remark statuses used. Temporary repositories removed except an empty, locked `move-files-portability-3` folder. Status `IN PROGRESS` → `READY FOR CODE REVIEW`; `review-feature-code` starts automatically.
- 2026-12-17 — review-feature-code — Independent code review by Google Gemini (`gemini-4-neon`; verified): APPROVED WITH REMARKS, R-001 (Major, §2/§8 TASK-026 misplacement) and R-002 (Minor, `review-feature-plan` step 6 "Any fix" skips step 7). Implementer (the build session, `claude-opus-5.5`; verified) accepted both. Status `READY FOR CODE REVIEW` → `CODE APPROVED WITH REMARKS`; the user's decision per remark is pending.
- 2026-12-17 — review-feature-code — The user decided R-001: fix and R-002: fix. Status stays `CODE APPROVED WITH REMARKS` (not `CHANGES REQUESTED`); final status `INCOMPLETE`. "Fix rounds" was 0 (below 2), so it is now 1, and `build-feature-request` starts automatically for the remarks marked "fix".
- 2026-12-17 — build-feature-request — Fix round 1: status `CODE APPROVED WITH REMARKS` → `IN PROGRESS`, no scope confirmation. Scope: R-001 and R-002, marked "fix" by the user in §11.
- 2026-12-17 — build-feature-request — Fix round 1 done: R-001 (§2 texts restored, §8 completed) and R-002 (commit `fffcd9d`); affected tests rerun and pass. Status `IN PROGRESS` → `READY FOR CODE REVIEW`; `review-feature-code` starts automatically.
- 2026-12-17 — review-feature-code — Review 2 by Google Gemini (`gemini-4-neon`; verified): R-001 and R-002 resolved, no new findings, all Definition of Done items hold: APPROVED. Status and final status `READY FOR PR`; review results committed.
- 2026-12-17 — review-feature-code — Pull request proposal shown (title `Move files (FEAT-move-files)`, base `updating-and-cleaning` ahead of its remote by `c1b1ba3` and `bb304b1`). The user declined; nothing was pushed and no pull request was opened. Status stays `READY FOR PR`.
- 2026-12-17 — review-feature-code — The user approved the same pull request proposal ("again, and open PR"), including pushing the 2 base commits `c1b1ba3` and `bb304b1`.
- 2026-12-17 — review-feature-code — Pull request not opened: `git push origin updating-and-cleaning` failed with HTTP 403 ("Permission to anniekvandijk/alpacamundo-angular-app.git denied to anniekvandijk-gt"). Nothing was pushed; the feature branch push and the pull request were not attempted. Status stays `READY FOR PR` (ASM-003 did not hold).
- 2026-12-17 — review-feature-code — The user pushed `updating-and-cleaning` (`bb304b1`) and `feature/move-files` (`a96fd78`) from their own terminal as `anniekvandijk`. Opening the pull request with the agent's GitHub tool failed: the token lacks the `read:user` or `user:email` scope; no pull request exists. Status stays `READY FOR PR`; the user opens the pull request manually.
- 2026-12-17 — review-feature-code — The user opened pull request #38 (https://github.com/anniekvandijk/alpacamundo-angular-app/pull/38), `feature/move-files` → `updating-and-cleaning`, 19 files; its title is "Feature/move files" instead of the proposed `Move files (FEAT-move-files)`. Link recorded in §11. Status `READY FOR PR` → `PR OPENED`. The final commit must be pushed by the user (the agent's push credentials lack write access).
