# Alpacamundo

Angular application for Alpacamundo.eu

## Building

Development/Local build:
ng build --configuration=development

Test build:
ng build --configuration=test

Production build:
ng build --configuration=production

## Static links

Links are imported from [links.mock.json](src/app/shared/seeding/links/links.mock.json)
and bundled during the build. LinkService reads links and their categories from
memory without backend requests. Link images are stored alongside the JSON in
[shared/seeding/links](src/app/shared/seeding/links) and copied to `assets/seeding/links`
during the build. The link page uses these local images, not blob storage.
Links retain only `imageName`; templates construct `assets/seeding/links/<imageName>`
without image metadata or a stored image URL.
Images were downloaded from `https://alpacamundo.blob.core.windows.net/links/`,
except `alpacamarkt.svg`, sourced from [AlpacaMarkt](https://alpacamarkt.nl/images/logo-wf.1dbcab6.svg).
Edit the JSON and rebuild/redeploy to publish changes. Link and category
management components, routes and menu entries have been removed;
LinkService only provides read operations.
Each link's `linkType` is a category name (`string`), not an ID/name object.
`getLinkTypes()` returns a flat `string[]` of unique category names;
`getLinkType()` returns a single category name.

## E2e testing
Run tests by clicking the arrow in the test file
Run `npx playwright test` to run the tests headless
Rn `npx playwright test --ui` to run the tests with the UI

Run `npx playwright show-report` to see the report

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


