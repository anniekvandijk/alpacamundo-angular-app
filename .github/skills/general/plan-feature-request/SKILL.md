---
name: plan-feature-request
description: Plan the technical approach, tasks, tests, and traceability for a specified feature request. Use when planning a feature after its specification, or for "een featureplan maken" or "een functiewens plannen".
---

# Plan a feature request

Step 2 of 5 in the feature workflow: add → **plan** → plan review → build →
code review. Follow the shared rules in `add-feature-request`.

| | |
| --- | --- |
| Document | `docs/features/<feature-name>/implementation-plan.md` |
| Owns | §4 Technical Approach, §5 Tasks, §6 verification lines, §7 Testing Strategy, §8 Traceability, §12 Specification AI row; may add technical items to §3 |
| Status | `SPECIFIED`, `PLAN REJECTED`, or `PLAN APPROVED WITH REMARKS` → `READY FOR PLAN REVIEW` |

Stop and refer the user to `add-feature-request` if the status is not
`SPECIFIED`, `PLAN REJECTED`, or `PLAN APPROVED WITH REMARKS`, if §2 or §6 is
empty, or if a blocking question is open. Do not implement anything. If §4–§8
already exist (after a rejected review, remarks marked "fix" in the §9
remarks table, or a build deviation), revise them instead of starting over,
and keep completed tasks ticked. After remarks, revise only for the remarks
marked "fix".

1. **Research.** Read the document and the affected code, conventions, tests,
   and build setup. Cite files for facts and mark assumptions.
2. **Approach (§4).** Describe the solution for the approach chosen in §1,
   the affected components, the alternatives with the reason for rejecting
   them (including the approach option not chosen), and the risks with
   mitigation and rollback.
3. **Tasks (§5).** Write small, independently verifiable tasks in order. Each
   lists its requirements, component, and verification. Keep the template's
   filename check task.
4. **Tests (§6, §7).** Give every acceptance criterion a verification method.
   List the tests that apply (`TEST-001`, ...) with their type and the
   criteria they cover.
5. **Trace (§8).** Map every requirement to its tasks, criteria, and tests.
   Tick a completeness check only when it holds. No task may add unspecified
   functionality.
6. **Agree.** Present a short summary and ask the user to confirm or revise.
   If §1, §2, or §6 should change, explain why and refer the user to
   `add-feature-request`.
7. **Record.** Fill the Specification AI row with your model family, set
   `READY FOR PLAN REVIEW`, and log it. Refer the user to `review-feature-plan`; do not
   start it automatically.