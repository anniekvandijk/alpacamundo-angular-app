---
name: build-feature-request
description: Build an approved feature by following its implementation plan and verify every acceptance criterion with evidence, ready for an independent code review. Use when implementing an approved feature or fixing code review findings, or for "een featureverzoek bouwen" or "een functiewens uitvoeren".
---

# Build a feature request

Step 4 of 5 in the feature workflow: add → plan → plan review → **build** →
code review. Follow the shared rules in `add-feature-request`.

| | |
| --- | --- |
| Document | `docs/features/<feature-name>/implementation-plan.md` |
| Owns | §10 Implementation & Verification, the §2 Status column, ticks and evidence in §5 and §6, §12 Implementation AI row |
| Status | `PLAN APPROVED`, `CHANGES REQUESTED`, `CODE APPROVED WITH REMARKS`, or `BLOCKED` → `IN PROGRESS` → `READY FOR CODE REVIEW` (or `BLOCKED`) |

Stop and explain what is missing if the status is not `PLAN APPROVED`,
`CHANGES REQUESTED`, `CODE APPROVED WITH REMARKS`, or `BLOCKED`, if §9 has
neither a review by a different
family than the Specification AI nor a user waiver, or if the Human reviewer
row does not approve building. Do not open a pull request; that follows the
code review. From `PLAN APPROVED` to `READY FOR PR`, the build runs without
the user; ask only on a deviation or after `BLOCKED`.

## Build

1. Set `IN PROGRESS`, tick "Implementation started", and log it. The scope is
   §5; there is no scope confirmation. After `CHANGES REQUESTED`, the scope is
   the code review findings in §11 that the implementer accepted, or that the
   user decided on if they were disputed. After `CODE APPROVED WITH REMARKS`,
   the scope is the remarks the user marked "fix" in the §11 remarks table.
   After `BLOCKED`, continue only when
   the user confirms the cause is resolved.
2. Work through §5 in order and tick each task when it is done. Implement only
   the agreed scope and follow project conventions.
3. On a deviation, stop and ask the user:
   - Small, without changing scope, approach, or criteria: record the
     decision in the §10 notes and §13, and continue.
   - Larger: set `SPECIFIED`, log the deviation, and refer the user to
     `plan-feature-request`. The revised plan goes through plan review again.
   - A change to §1, §2, or §6: refer the user to `add-feature-request`.
   - Work cannot continue: set `BLOCKED` and record why.

## Verify

4. Run the tests in §7, the build, and each criterion's verification.
   Exercise the feature in its intended environment where feasible; a passing
   build does not prove behavior.
5. Record evidence for each criterion in §6 and tick only those that passed.
   Set a requirement to `DONE` when all its criteria pass. Fix issues caused
   by the change, and mark failures and untested items clearly.

## Hand over

6. Check your own sections: every task and criterion ticked, or accepted by
   the user as an exception, and §10 and the implementation notes filled.
   Check the name of every changed file, following the shared rules. Report
   anything missing.
7. Fill the Implementation AI row with your model family, set
   `READY FOR CODE REVIEW`, and log it. Then start `review-feature-code`
   automatically. Do not edit §11; the code review owns it, including the
   fix-round count.