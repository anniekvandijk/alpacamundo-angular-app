# Feature Implementation Plan: [Feature title]

> **Purpose:** Define, review, and verify a feature before implementation.
>
> - **Status:** DRAFT
> - **Feature ID:** FEAT-[directory-name]
> - **Created:** YYYY-MM-DD
> - **Author:** [Human / AI model family]
> - **Reviewer:** Pending

<!--
Status flow: DRAFT → SPECIFIED → READY FOR PLAN REVIEW → PLAN APPROVED →
IN PROGRESS → READY FOR CODE REVIEW → READY FOR PR → PR OPENED.
From PLAN APPROVED to READY FOR PR the chain runs without the user: build,
code review, and at most two fix rounds. The user checks the pull request
proposal before it is opened (PR OPENED).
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
| Specify, plan, and build | [Model] | [Family] |
| Plan review and code review | [Model] | [Family] |

## 1. Objective

<!-- Owner: add-feature-request -->

**Problem**
[What problem are we solving?]

**Expected outcome**
[What should the feature accomplish?]

**Scope**

- [What is included?]

**Out of scope**

- [What will NOT be implemented?]

**Premise check**

- Might be the wrong problem: [What could make this the wrong problem to
  solve, or a symptom of another one?]
- Clarify before proceeding: [What must be known first; link open questions
  in §3]
- Direction confirmed: [YYYY-MM-DD, or open]

**Approach options**

- Conventional: [The expected, lower-risk approach]
- Ambitious: [An approach that could materially improve the result, and at
  what extra cost or risk]
- Chosen: [Conventional / Ambitious / combination, with the user's reason
  and date]

## 2. Requirements

<!-- Owner: add-feature-request; build-feature-request updates Status.
Priority: MUST / SHOULD / COULD. Status: OPEN / DONE. -->

| ID | Requirement | Priority | Status |
| --- | --- | --- | --- |
| REQ-001 | [Requirement] | MUST | OPEN |

## 3. Assumptions & Open Questions

<!-- Owner: add-feature-request; plan-feature-request may add technical items.
Blocking questions must be resolved before implementation. -->

### Assumptions

- **ASM-001:** [Assumption]
  - Impact if incorrect: [Impact]

### Open questions

- **Q-001:** [Question]
  - Owner: [Human / AI]
  - Blocking: YES / NO
  - Answer: [Answer, or open]

## 4. Technical Approach

<!-- Owner: plan-feature-request -->

**Proposed solution**
[Short description. Cite files for facts and mark assumptions.]

**Affected components**

- [Component / module / file]

**Alternatives considered**

- [Alternative and reason for rejection]

**Risks and rollback**

- [Risk and mitigation]
- Rollback: [How to undo the change]

## 5. Implementation Tasks

<!-- Owner: plan-feature-request; build-feature-request ticks tasks.
Tasks are small, independently verifiable, and linked to requirements. -->

- [ ] **TASK-001:** [Description]
  - Requirements: REQ-001
  - Component: [Component]
  - Verification: [How to verify]
- [ ] **TASK-002:** Check that each changed file's name still reflects its
  contents.
  - Requirements: all
  - Component: all changed files
  - Verification: review of the changed-file list

## 6. Acceptance Criteria

<!-- Owner: add-feature-request (behavior and requirement);
plan-feature-request (verification); build-feature-request (tick and evidence).
Every requirement has at least one measurable criterion. -->

- [ ] **AC-001:** [Expected behavior]
  - Requirement: REQ-001
  - Verification: [Test / observation]
  - Evidence: [Filled in during build]

## 7. Testing Strategy

<!-- Owner: plan-feature-request. List only the test types that apply:
Unit, Integration, API, End-to-end, Regression, Security, Manual. -->

| ID | Type | Description | Covers |
| --- | --- | --- | --- |
| TEST-001 | [Type] | [What is tested] | AC-001 |

**Test requirements**

- Every acceptance criterion is covered.
- Existing functionality must not regress.
- Tests are repeatable.

## 8. Traceability

<!-- Owner: plan-feature-request -->

| Requirement | Task | Acceptance criteria | Test |
| --- | --- | --- | --- |
| REQ-001 | TASK-001 | AC-001 | TEST-001 |

**Completeness check**

- [ ] Every requirement has an implementation task.
- [ ] Every requirement has acceptance criteria.
- [ ] Every acceptance criterion has a test.
- [ ] No task implements unspecified functionality.

## 9. Independent AI Review

<!-- Owner: review-feature-plan. The reviewer is from a different model
family than the Specification AI and does not modify files. -->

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

**Fix rounds:** 0 (at most two automatic rounds)

**Final status:** [READY FOR PR / PR OPENED / INCOMPLETE]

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

- YYYY-MM-DD — [skill] — [Status change, decision, or agreement]