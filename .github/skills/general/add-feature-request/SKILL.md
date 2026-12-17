---
name: add-feature-request
description: Capture a new feature request and specify it with the user until the objective, requirements, and acceptance criteria are agreed. Use when adding or specifying a feature idea, or for "een featureverzoek toevoegen" or "een functiewens beoordelen".
---

# Add and specify a feature request

Step 1 of 5 in the feature workflow: **add** → plan → plan review → build →
code review.

| | |
| --- | --- |
| Document | `docs/features/<feature-name>/implementation-plan.md` |
| Template | [assets/implementation-plan-template.md](./assets/implementation-plan-template.md) |
| Owns | Header, Models, §1 Objective, §2 Requirements, §3 Assumptions & Open Questions, §6 Acceptance Criteria (behavior and requirement) |
| Status | new → `DRAFT` → `SPECIFIED` |

## Shared rules

These rules apply to all five feature workflow skills.

- Guide the user in their language. Write all document content in English,
  translating the user's answers faithfully.
- Edit only the sections your skill owns. Do not invent details or treat open
  questions as resolved.
- Log every status change, user agreement, and decision in §13 with the date.
- Record model families as verified (reported by the runtime) or
  user-reported; both count as confirmed and are not asked again. If the
  current session's family is unknown or differs from "Models", run the step
  in a subagent with the agreed model, without asking, and log it in §13. If
  a previous step's family in §12 is missing or unknown, ask the user; never
  guess.
- Once the user agrees, write the change without asking separately for
  permission.
- A change to §1, §2, or §6 after `SPECIFIED` returns the status to `DRAFT`.
  It goes back through this skill, and later stages must be redone.
- When you change a file, check whether its name still reflects its contents.
  If a rename fits, update all references and preserve required naming
  conventions and compatibility. Ask before making a breaking rename.

## Models

Defaults for new requests:

| Step | Model | Family |
| --- | --- | --- |
| Specify, plan, and build | `claude-opus-5.5` | Anthropic Claude |
| Plan review and code review | `gemini-4-neon` | Google Gemini |

- At the start of the workflow, show the models for all steps and ask once
  whether the user wants to change them. Record the agreed models in the
  document's "Models" section and log them in §13.
- Later skills use the models in the document without asking again; they only
  name the model they use. A later change by the user is recorded the same
  way.
- If the current session runs a different or unknown model than the step
  needs, run the step in a subagent with the agreed model and log it in §13,
  as in the shared rules.
- Run reviews as read-only subagents with the agreed reviewer model. A
  reviewer must always be from a different family than the model it reviews;
  if a change would break that, point it out and ask for another model.

## Capture

1. Ask for a title if it is missing. Derive the directory name: lowercase
   ASCII letters and numbers joined by single hyphens, accents removed, no
   leading or trailing hyphen. If nothing remains, ask for another name.
2. If `docs/features` already contains that name (ignoring case), ask for
   another one. Never overwrite or reuse. Check again just before writing.
3. Ask in one form for the problem, expected outcome, scope, and out of scope.
   Explain each field briefly; answers may stay blank. In the same form, show
   the default models for all steps and ask whether to change them.
4. Show the title, directory, answers, and models, and ask for confirmation.
   If the user declines, write nothing.
5. Create the document from the template. Fill in the title, the header
   (status `DRAFT`, feature ID `FEAT-<feature-name>`, date, and author: the
   user and your model family), "Models", §1, and a §13 entry. Leave the rest
   as placeholders. Verify the file.
6. Ask whether to specify the request now. If not, say where the file is and
   what is still open.

## Specify

For an existing request, check that its document exists. If its structure is
wrong, report it and ask before changing anything. If its "Models" section is
empty, agree on the models first as described under "Models". Read the
document and the relevant project context, and separate facts from
assumptions.

1. **Understand.** Restate the goal: who benefits and why. List up to three
   key assumptions (`ASM-001`, ...) with their impact if wrong. Ask the user to
   correct them.
2. **Challenge the premise.** What might be the wrong problem: a symptom of
   something else, a goal that a simpler change or no change would meet, or
   a solution disguised as a problem? What must be clarified before
   proceeding? Record open questions (`Q-001`, ...) with an owner and whether
   they block. Record this under "Premise check" in §1, and ask the user to
   confirm the direction before continuing.
3. **Propose approaches.** Once the direction is confirmed, propose two
   approaches: a conventional one, and a more ambitious one that could
   materially improve the result, with its extra cost and risk. Stay at the
   level of what the feature does, not how it is built. Let the user choose,
   and record the options and the choice under "Approach options" in §1.
4. **Specify.** Based on the chosen approach, propose requirements
   (`REQ-001`, ...; `MUST`, `SHOULD`, or `COULD`; status `OPEN`) and
   measurable acceptance criteria (`AC-001`, ...), each linked to one
   requirement. Every requirement needs at least one criterion. Leave
   verification to planning. Ask the user to confirm or revise.
5. **Record.** Write §1, §2, §3, and §6, and log the decisions in §13.
6. **Agree.** Set `SPECIFIED` only when the user explicitly agrees to §1, §2,
   and §6 and no blocking question remains. Otherwise keep `DRAFT` and say
   what is open. Once `SPECIFIED`, continue immediately with
   `plan-feature-request`.