# Feature workflow skills

Version: 1.0.0

Five skills take a feature from idea to pull request. Each feature has one
implementation plan document, and each skill fills its own sections of it.

| Step | Skill | What it does |
| --- | --- | --- |
| 1 | `add-feature-request` | Captures the request, challenges the premise, offers a conventional and an ambitious approach, and agrees on requirements and acceptance criteria. Also holds the shared rules, the models, and the template. |
| 2 | `plan-feature-request` | Plans the technical approach, tasks, testing strategy, and traceability. |
| 3 | `review-feature-plan` | Has a model from a different family review the plan independently, and gets the user's approval to build. |
| 4 | `build-feature-request` | Builds the feature by following the plan, and verifies every acceptance criterion with evidence. |
| 5 | `review-feature-code` | Has a model from a different family than the builder review the code, rerun the tests, and check the Definition of Done before a pull request. |

## Status flow

`DRAFT` → `SPECIFIED` → `READY FOR PLAN REVIEW` → `PLAN APPROVED` →
`IN PROGRESS` → `READY FOR CODE REVIEW` → `READY FOR PR` → `PR OPENED`

From `PLAN APPROVED` to `READY FOR PR`, the chain runs without the user:
build, code review, and at most two automatic fix rounds. The user is asked
only on a deviation, a disputed finding, a decision on code-review remarks,
or after two failed rounds. At
`READY FOR PR`, the user checks the pull request proposal before it is opened.
When a review approves with remarks, the user always decides fix or accept
per remark; fixed remarks are reviewed again.

| Status | Set by | Meaning |
| --- | --- | --- |
| `DRAFT` | `add-feature-request` | The request is captured; specification is not complete. |
| `SPECIFIED` | `add-feature-request` | The user agreed the objective, requirements, and acceptance criteria. |
| `READY FOR PLAN REVIEW` | `plan-feature-request` | The user agreed the plan. |
| `PLAN APPROVED` | `review-feature-plan` | The plan was reviewed, and the user approved building. |
| `PLAN APPROVED WITH REMARKS` | `review-feature-plan` | The plan review approved with remarks; the user decides per remark. All accepted: `PLAN APPROVED`; any fix: back to `plan-feature-request` and a new review. |
| `PLAN REJECTED` | `review-feature-plan` | The plan needs changes; back to `plan-feature-request`. |
| `IN PROGRESS` | `build-feature-request` | The build has started. |
| `BLOCKED` | `build-feature-request` | The build cannot continue until the cause is resolved. |
| `READY FOR CODE REVIEW` | `build-feature-request` | The build is done and verified. |
| `CHANGES REQUESTED` | `review-feature-code` | The code review found issues; back to `build-feature-request`. |
| `CODE APPROVED WITH REMARKS` | `review-feature-code` | The code review approved with remarks; the user decides per remark. All accepted: `READY FOR PR`; any fix: a fix round (`IN PROGRESS` → `READY FOR CODE REVIEW`) and a new review. |
| `READY FOR PR` | `review-feature-code` | The code review approved the changes; the pull request proposal is shown to the user. |
| `PR OPENED` | `review-feature-code` | The user approved the proposal, and the pull request is open. |

A change to the objective, requirements, or acceptance criteria after
`SPECIFIED` returns the status to `DRAFT`.
