# Templates base de la feature

## `src/app/features/{nombre}/{nombre}.component.ts`

```typescript
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { {Nombre}Service } from './services/{nombre}.service';

@Component({
  selector: 'app-{nombre}',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './{nombre}.component.html',
  styleUrl: './{nombre}.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class {Nombre}Component {
  private readonly {nombre}Service = inject({Nombre}Service);
}
```

## `src/app/features/{nombre}/{nombre}.routes.ts`

```typescript
import { Routes } from '@angular/router';
import { {Nombre}Component } from './{nombre}.component';

export const {NOMBRE}_ROUTES: Routes = [
  {
    path: '',
    component: {Nombre}Component,
  },
];
```

## `src/app/features/{nombre}/services/{nombre}.service.ts`

```typescript
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { catchError, Observable, shareReplay, throwError } from 'rxjs';
import { {Nombre}Model } from '../models/{nombre}.model';

@Injectable({ providedIn: 'root' })
export class {Nombre}Service {
  private readonly http = inject(HttpClient);

  getAll(): Observable<{Nombre}Model[]> {
    return this.http.get<{Nombre}Model[]>('/api/{nombre}').pipe(
      catchError((error) => {
        return throwError(() => error);
      }),
      shareReplay(1),
    );
  }
}
```

## `src/app/features/{nombre}/models/{nombre}.model.ts`

```typescript
export interface {Nombre}Model {
  id: string;
}
```

## `src/app/features/{nombre}/{nombre}.component.html`

```html
<section class="{nombre}">
  <h1>{Nombre}</h1>
</section>
```

## `src/app/features/{nombre}/{nombre}.component.scss`

```scss
.{nombre} {
  display: block;
}
```

## Registro en `src/app/app.routes.ts`

```typescript
{
  path: '{nombre}',
  loadChildren: () =>
    import('./features/{nombre}/{nombre}.routes').then((m) => m.{NOMBRE}_ROUTES),
}
```
