# Angular20Tutorial

Angular 20 standalone application demonstrating:
- Template-driven and Reactive Forms
- Simple client-side routing
- HTTP CRUD against a Students API
- Bootstrap styling

Key files:
- App component: [src/app/app.ts](src/app/app.ts), template: [src/app/app.html](src/app/app.html), routes: [src/app/app.routes.ts](src/app/app.routes.ts), config: [src/app/app.config.ts](src/app/app.config.ts)
- Template-driven form: [src/app/components/student/student.ts](src/app/components/student/student.ts), template: [src/app/components/student/student.html](src/app/components/student/student.html)
- Reactive form: [src/app/components/reactive-student/reactive-student.ts](src/app/components/reactive-student/reactive-student.ts), template: [src/app/components/reactive-student/reactive-student.html](src/app/components/reactive-student/reactive-student.html)
- Global styles: [src/styles.css](src/styles.css)
- Angular build config: [angular.json](angular.json)
- NPM scripts: [package.json](package.json)

## Prerequisites

- Node.js 18+ (LTS recommended)
- NPM 9+
- Angular CLI 20.x (`npm i -g @angular/cli`)

## Install

```bash
npm install
```

## Run (dev server)

```bash
npm start
# then open http://localhost:4200/
```

VS Code debug configs are included:
- Launch: `.vscode/launch.json`
- Tasks: `.vscode/tasks.json`

## Build

```bash
npm run build
# output in dist/angular20-tutorial/browser
```

## Test

```bash
npm test
```

## Routing

Routes are defined in [src/app/app.routes.ts](src/app/app.routes.ts):

- `/Students` → template-driven form ([Student](src/app/components/student/student.ts))
- `/Reactive-Student-Form` → reactive form ([ReactiveStudent](src/app/components/reactive-student/reactive-student.ts))

The top navbar in [src/app/app.html](src/app/app.html) uses `routerLink` for navigation.

## Backend API

Both pages call a Students API at:
- GET `http://localhost:5001/api/Students`
- POST `http://localhost:5001/api/Students`
- PUT `http://localhost:5001/api/Students/{id}`
- DELETE `http://localhost:5001/api/Students/{id}`

Expected payload (for POST/PUT):
```json
{
  "id": "string",
  "name": "string",
  "isGraduated": true,
  "course": ["string"],
  "gender": "string",
  "age": 0
}
```

## Forms

- Template-driven ([src/app/components/student/student.ts](src/app/components/student/student.ts) + [student.html](src/app/components/student/student.html)):
  - Uses `[(ngModel)]` for basic fields.
  - Course is edited as comma-separated text and converted to `string[]` via `onCourseInputChange()`.
  - Save/Update toggles by checking `studentObj.id`.

- Reactive ([src/app/components/reactive-student/reactive-student.ts](src/app/components/reactive-student/reactive-student.ts) + [reactive-student.html](src/app/components/reactive-student/reactive-student.html)):
  - Strongly typed `FormGroup`.
  - UI control `courseText: FormControl<string>` collects comma-separated values; converted to `string[]` before calling the API and joined when editing.
  - Submit with `(ngSubmit)`.

## Styling

Bootstrap is added via [angular.json](angular.json). Global tweaks live in [src/styles.css](src/styles.css).

## Project configuration

- Strict TypeScript and Angular template checks enabled: [tsconfig.json](tsconfig.json)
- Standalone components (no NgModules). Providers in [src/app/app.config.ts](src/app/app.config.ts).
- Entry point: [src/main.ts](src/main.ts)
- Index document: [src/index.html](src/index.html)

## Troubleshooting

- If components don’t render or you see “not a known element,” ensure component decorators use `styleUrls` (plural, array). For example in [src/app/app.ts](src/app/app.ts):
```ts
@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {}
```

- If navigation doesn’t change the URL, use `routerLink="RoutePath"` or `[routerLink]="'RoutePath'"` on `<a>` elements (as in [src/app/app.html](src/app/app.html)).

- If the hand cursor doesn’t show on menu links, keep `routerLink` only and set a CSS rule (already present):
```css
/* src/styles.css */
.nav-link { cursor: pointer; }
```

- If API calls fail:
  - Start your backend at `http://localhost:5001/`
  - Check CORS settings on the API
  - Verify payload shape (course must be an array of strings)

## Scripts

Defined in [package.json](package.json):
- `start` → `ng serve`
- `build` → `ng build`
- `test` → `ng test`
- `watch` → dev build watch

## License

Private sample for learning purposes.
