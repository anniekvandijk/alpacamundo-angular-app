---
name: review-feature-code
description: Independently review the code changes of an implemented feature with a different model family. Reruns tests, checks regressions, security, and the Definition of Done, and approves the pull request. Use when reviewing a built feature, or for "de code laten reviewen" or "een featureverzoek code-reviewen".
---

# Independent code review

Step 5 of 5 in the feature workflow: add → plan → plan review → build →
**code review**. Follow the shared rules in `add-feature-request`.

| | |
| --- | --- |
| Document | `docs/features/<feature-name>/implementation-plan.md` |
| Owns | §11 Code Review & Definition of Done, §12 Code Review AI row |
| Status | `READY FOR CODE REVIEW` → `READY FOR PR` or `CHANGES REQUESTED`; `READY FOR PR` → `PR OPENED` |

Stop if the status is not `READY FOR CODE REVIEW`. This review cannot be
waived. The reviewer may run tests and builds but does not modify files.

## Choose the reviewer

1. Confirm the Implementation AI's model family as in the shared rules: a
   verified or user-reported family in §12 counts as confirmed; if it is
   missing or unknown, ask the user.
2. Use the reviewer model from the document's "Models" section. It must be
   from a different family than the Implementation AI. Send nothing to other
   external services without explicit approval. If no other family is
   available, the user may run the review elsewhere and paste the results.
   Never present a same-family review as independent.

## Review

3. Give the reviewer the document, the feature's code changes, and the
   necessary context. Ask it to:
   - review the changes against the requirements, tasks, and project
     conventions;
   - rerun the tests in §7, the build, and lint independently, and report the
     commands and results;
   - check for regressions and security issues, such as secrets, unsafe input
     handling, and vulnerable dependencies;
   - check that every changed file's name still reflects its contents;
   - assess every Definition of Done item in §11, including whether the
     document is complete;
   - give each finding a severity and evidence (file and line) or explicit
     uncertainty, and propose a result: `APPROVED` or `CHANGES REQUESTED`.
4. Have the implementer assess the findings: the build session, or a new
   session of the Implementation AI's family; record which. Ask the user only
   when a finding is disputed (a deviation) or after two failed fix rounds;
   otherwise continue without the user.

## Record and decide

5. Fill §11 (Definition of Done, test results, findings, the implementer's
   response, and the result) and the Code Review AI row, and log the outcome.
6. If changes are needed, set `CHANGES REQUESTED` and the final status
   `INCOMPLETE`, and log it. Then check "Fix rounds" in §11 first: if it is
   below 2, increment it and start `build-feature-request` automatically;
   after the fixes, the code review runs again. If it is already 2, do not
   increment it; ask the user how to continue.
7. Approve only when every Definition of Done item holds and no blocking
   finding remains. Then set the status and the final status to
   `READY FOR PR`, log it, and commit the review results.

## Pull request

8. Show the user the pull request proposal:
   - Title: `<Feature title> (FEAT-<feature-name>)`.
   - Description: a summary; the changes; a table of requirements, acceptance
     criteria, and results; the tests; the reviews; and a link to the
     implementation plan.
   - Base: the branch the feature branch was created from. If the base is
     ahead of its remote, list those commits and state that approving also
     pushes them.
9. After the user's approval, push the base if it is ahead, push the feature
   branch, and open a normal pull request. Record the link in §11, set
   `PR OPENED`, log it, commit the document, and push the feature branch
   again. If any of this fails, keep `READY FOR PR`, log it, and report the
   reason.