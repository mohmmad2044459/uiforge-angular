# UIForge Angular

UIForge is a collection of 138 standalone Angular UI templates in 19 categories. It gives developers editable component source for navigation, headers, forms, pricing, FAQs and more. Use the CLI to browse and copy a component directly into your application. No backend or database is required.

## Requirements

- Node.js 24 recommended.
- Angular 22 and Tailwind CSS 4 in the application using the templates.
- Some templates use mock data, links and demo interactions. Connect them to your own routing, services, data and authentication as needed.

## Try locally

From this repository:

```sh
node cli.mjs list
node cli.mjs list "Navigation Bars"
node cli.mjs show paloma-fixed-navbar
node cli.mjs add paloma-fixed-navbar ./my-app/src/app/components
```

The add command refuses to overwrite an existing file. Import the generated standalone component into the parent component and use its selector.

```ts
import { Component } from '@angular/core';
import { PalomaFixedNavbarComponent } from './components/paloma-fixed-navbar.component';

@Component({
  selector: 'app-root',
  imports: [PalomaFixedNavbarComponent],
  template: '<app-paloma-fixed-navbar />',
})
export class App {}
```

Ensure Tailwind CSS 4 is configured in the consumer application and scans the copied TypeScript component files.

## Test and package

```sh
npm ci
npm test
npm run test:angular
npm pack --dry-run
```

The first test checks the source catalog and CLI behavior. The second compiles all templates with Angular strict template checking. The pack command lists the files that would be included in the npm package.

## Project status and scope

This is a release candidate for owner review. The public-facing package has not been published. It intentionally excludes the original application's backend, database configuration, dashboard, commerce integration, GSAP templates and runtime files, templates with third-party source metadata, and templates that reference external URLs except SVG namespace identifiers. These exclusions are based on the available source and are not a guarantee of intellectual-property clearance.

The npm manifest remains private until the owner confirms publication rights and finalizes the license. See `PUBLISHING.md` for the review checklist. Do not publish any source you do not have the rights to distribute.

## Contributing

Please see `CONTRIBUTING.md`. Report component defects with a minimal reproducible example. Use fictional content and personally owned or appropriately licensed assets and document any third-party attribution.
