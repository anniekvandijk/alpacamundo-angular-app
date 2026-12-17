---
name: review-feature-plan
description: Arrange an independent review of a feature implementation plan by a different model family, settle the findings with the user, and get approval to build. Use when reviewing a feature plan, or for "een featureplan laten beoordelen".
---

# Independent plan review

Step 3 of 5 in the feature workflow: add → plan → **plan review** → build →
code review. Follow the shared rules in `add-feature-request`.

| | |
| --- | --- |
| Document | `docs/features/<feature-name>/implementation-plan.md` |
| Owns | Reviewer in the header, §9 Independent AI Review, §12 Review AI and Human reviewer rows |
| Status | `READY FOR PLAN REVIEW` → `PLAN APPROVED`, `PLAN APPROVED WITH REMARKS`, or `PLAN REJECTED`; `PLAN APPROVED WITH REMARKS` → `PLAN APPROVED` |

Stop if the status is not `READY FOR PLAN REVIEW`, or `PLAN APPROVED WITH
REMARKS` with remarks still awaiting the user's decision. Do not implement
anything.

## Choose the reviewer

1. Confirm the Specification AI's model family as in the shared rules: a
   verified or user-reported family in §12 counts as confirmed; if it is
   missing or unknown, ask the user.
2. Use the reviewer model from the document's "Models" section. It must be
   from a different family than the Specification AI. Send nothing to other
   external services without explicit approval. If no other family is
   available, the user may run the review elsewhere and paste the findings.
   Never present a same-family review as independent.
3. Only the user can waive the review. Record the waiver, date, and reason in
   §9, and continue at step 7.

## Review

4. Give the reviewer the document and the necessary context; it must not
   modify files. If the §9 remarks table has remarks marked "fix" from an
   earlier review, the reviewer first checks each of them, and you fill in
   its "Re-review result". Ask the reviewer to assess every §9 checklist item,
   name the strongest reason the plan might fail, give evidence or explicit
   uncertainty for each finding, and propose a result: `APPROVED`,
   `APPROVED WITH REMARKS`, or `REJECTED`.
5. Have the plan author assess the findings and propose targeted revisions.
   The plan author is the planning session, or a new session of the same
   model family; record which. Present the findings and the response to the
   user. This skill does not revise the plan itself.
6. On `APPROVED WITH REMARKS`, set `PLAN APPROVED WITH REMARKS`, log it, and
   enter each remark in the §9 remarks table. Always ask the user to decide
   each remark: fix or accept. Only the user decides. Record the decision and
   "Resolved in" (`plan-feature-request` with the section, or
   `add-feature-request` if §1, §2, or §6 change), then resume the workflow:
   - All accepted: continue at step 7, then step 8.
   - Any fix: keep `PLAN APPROVED WITH REMARKS`, log it, complete step 7, and
     refer the user to `plan-feature-request`, or to `add-feature-request` if
     §1, §2, or §6 change. The revised plan goes through plan review again.

## Record

7. Fill §9 (checklist, result, findings, the plan author's response, and the
   remarks table), the Reviewer in the header, and the Review AI row.
8. Set `PLAN APPROVED` only when the result is `APPROVED` or all remarks are
   accepted, and the user explicitly approves building; record that in the
   Human reviewer row. Log it in §13, then commit only the document
   (`git commit -- <document path>`), so the plan commit precedes any code
   commit. Then start `build-feature-request` automatically; from here the
   chain runs without the user up to `READY FOR PR`. If the result is
   `REJECTED`, set `PLAN REJECTED`, log it, and refer the user to
   `plan-feature-request`. Never overwrite `PLAN APPROVED WITH REMARKS` with
   remarks marked "fix" (step 6). Otherwise keep `READY FOR PLAN REVIEW`, log
   it, and say what remains.