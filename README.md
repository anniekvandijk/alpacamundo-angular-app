# Alpacamundo

Angular application for Alpacamundo.eu

## Building

Development/Local build:
`npm run build -- --configuration development`

Test build:
`npm run build:test`

Production build:
`npm run build:prod`

## Feature requests

Each feature has one document, `docs/features/<feature-name>/implementation-plan.md`,
based on the [implementation plan template](.github/skills/general/add-feature-request/assets/implementation-plan-template.md).
Five skills each fill their own sections. The user agrees the specification,
the plan, and building; from `PLAN APPROVED` to `READY FOR PR` the chain runs
without the user, and the user checks the pull request proposal:

| Step | Skill | Fills | Status |
| --- | --- | --- | --- |
| 1 | `add-feature-request` | Models, objective, premise check, approach options, requirements, assumptions and questions, acceptance criteria | `DRAFT` → `SPECIFIED` |
| 2 | `plan-feature-request` | Technical approach, tasks, testing strategy, traceability | → `READY FOR PLAN REVIEW` |
| 3 | `review-feature-plan` | Independent plan review by a different model family; the user decides each remark; user approval | → `PLAN APPROVED`, `PLAN APPROVED WITH REMARKS`, or `PLAN REJECTED` |
| 4 | `build-feature-request` | Implementation and verification with evidence | → `IN PROGRESS` → `READY FOR CODE REVIEW` |
| 5 | `review-feature-code` | Independent code review by a different model family than the implementer: tests, regressions, security, Definition of Done; at most two automatic fix rounds; the user decides each remark; pull request after the user's check | → `READY FOR PR`, `CODE APPROVED WITH REMARKS`, or `CHANGES REQUESTED` → `PR OPENED` |

A change to the objective, requirements, or acceptance criteria after
`SPECIFIED` returns the status to `DRAFT`. A pull request is opened only after
the code review approves it and the document is complete. The models per step
are agreed once at the start of the workflow and recorded in the document;
later steps use them without asking again.

## Static links

Each link is maintained in a Markdown file in
[shared/seeding/links/items](src/app/shared/seeding/links/items).
The YAML frontmatter contains the parameters; the content below it is the
description as Markdown or existing HTML. The content loader converts it to
HTML before Angular builds the site.

| Field | Required value |
| --- | --- |
| `id` | Slug matching the Markdown filename without `.md`, stored as a quoted string. Use lowercase ASCII letters, numbers and single hyphens; keep it stable. |
| `title` | Visible title; determines alphabetical ordering using Dutch collation. |
| `url` | Complete absolute HTTPS URL. |
| `linkType` | Category name; the skill offers the categories from the current Markdown files. |
| `imageName` | Exact filename, including extension and case, from the images directory. |
| Body below frontmatter | Non-empty description as Markdown or HTML. |

```markdown
---
id: "example-alpaca-farm"
title: "Example alpaca farm"
url: "https://example.com/"
linkType: "Fokkers"
imageName: "alpacaosli.jpg"
---

A description of this website, with **Markdown formatting** if desired.
```

Save this example as `example-alpaca-farm.md`. If a slug is already in use,
the skill reports the conflict and asks for a different name or permission
to add the first available numeric prefix, such as `1-example-alpaca-farm`.

Images are stored in
[shared/seeding/links/images](src/app/shared/seeding/links/images) and copied to
`assets/seeding/links` during the build. Links retain only `imageName`;
templates construct the local image URL without image metadata.
Images were downloaded from `https://alpacamundo.blob.core.windows.net/links/`,
except `alpacamarkt.svg`, sourced from [AlpacaMarkt](https://alpacamarkt.nl/images/logo-wf.1dbcab6.svg).

[links.mock.json](src/app/shared/seeding/links/links.mock.json) remains unchanged
as a historical migration reference, not as an active source. Its numeric
IDs are historical; Markdown links use filename-based slugs.
Do not add new links to the JSON.

### Shared content engine

The engine consists of two Node.js ES modules:

- [content-loader.mjs](scripts/content-loader.mjs): reads only Markdown entries,
  uses `gray-matter` for YAML frontmatter and `marked` for HTML, and returns a
  content store with a Map per collection, keyed by ID.
- [build-content.mjs](scripts/build-content.mjs): defines the collections and
  their validation/object construction, calls the loader once for the complete
  store, and publishes it for Angular.

Only links are registered now. To migrate another collection, add its model,
source directory and validation/object-construction callback to `collections`
in the build script. The loader stays the same; link-specific slug and
image requirements are not imposed on other collections.
There is no JSON content loader. Other mock files remain outside this pipeline
until their content is migrated to Markdown.

The build script generates the ignored
[content-index.ts](src/generated/content-index.ts), exporting typed `CONTENT`
records from the store. Links use the existing `Link` model, with rendered HTML
in `body`. There are no intermediate JSON files. Never edit generated output.

The production sequence is:

```text
npm run build:prod
  -> Node build-content.mjs
  -> loadContent(collections) once
  -> complete ContentStore in Node memory
  -> generate content-index.ts
  -> Angular production build
```

### Generating and developing

`npm install` / `npm ci` and the npm build commands validate and publish the
complete store before Angular starts. `npm run content:build` performs only
the content step. `npm run content:check` checks both Node scripts with the
existing TypeScript compiler and JSDoc types. The engine runs on Node 20 or newer
without a TypeScript runner.

`npm start` watches entries and images while serving the site.
`npm run watch` does the same while building in watch mode. Valid edits,
additions and deletions rebuild the complete store automatically. Invalid edits are
reported with their file and field and do not replace the last valid data;
fix the source file to trigger regeneration. Invalid input during a standalone
content build or initial build stops the command with an error. Output is
replaced atomically and only when its contents change.

Use the npm commands above. When calling `ng` directly, run
`npm run content:build` first so the source data is up to date.
Publishing changes requires rebuilding and deploying.

The Node store exists only in the build process. Angular imports the generated
module, not that process's memory. The browser receives already built objects
when their JavaScript chunk loads, without fetching or parsing
Markdown or JSON source files. The link route stays lazy loaded with the site's
existing background preloading; link data is not added to the initial bundle.
Node's filesystem APIs, `gray-matter` and `marked` are not imported by Angular.
Existing HTML rendering keeps Angular's sanitization; `marked` itself does not
sanitize HTML.
Link and category administration has been removed. LinkService retains its
read-only Observable API, with string values for link types.

### Adding a link with Copilot

Ask Copilot to add a new link to use the repository's
[add-link skill](.github/skills/project-specific/add-link/SKILL.md). It guides you through title,
URL, an existing category, an image or image source, and a description.
It confirms the content, derives the slug from the title and uses the
[entry template](.github/skills/project-specific/add-link/assets/link.template.md).
The body can contain Markdown or HTML. After saving, it runs
`npm run content:build` to validate the complete store, including the new entry.

### Editing a link with Copilot

Ask Copilot to edit an existing link to use the repository's
[edit-link skill](.github/skills/project-specific/edit-link/SKILL.md). It helps select the
entry and confirm the requested changes, retains the existing slug unless
explicitly changed, and validates the content after saving.

## How To deploy manually
Need:
- docker extension vsCode to easy build en push images.
- registry connected to docker extension to push image to.
- some place to deploy the image to.

1. build the corresponding build
2. start docker desktop
3. build docker image
4. test docker image locally with docker desktop
5. push docker image to registry !with right tag!
6. ... restart container with new pulled image 


