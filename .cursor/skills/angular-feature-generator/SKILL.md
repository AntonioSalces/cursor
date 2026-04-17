---
name: angular-feature-generator
description: >-
  Genera la estructura completa de una feature Angular con componente, servicio,
  modelos y rutas. Use when creating angular features, scaffolding modules,
  generating components with services, or when the user mentions "nueva feature",
  "scaffold", or "crear modulo".
---

# Angular Feature Generator

## Objetivo

Crear una feature Angular completa en `src/app/features/{nombre}/` respetando las rules del proyecto.

## Workflow

1. Pedir o inferir `nombre` de la feature (kebab-case para rutas y archivos).
2. Crear estructura:

```text
src/app/features/{nombre}/
├── {nombre}.component.ts
├── {nombre}.component.html
├── {nombre}.component.scss
├── {nombre}.routes.ts
├── services/
│   └── {nombre}.service.ts
├── models/
│   └── {nombre}.model.ts
└── components/
```

3. Generar archivos base usando `templates.md`:
   - componente standalone con `ChangeDetectionStrategy.OnPush`
   - servicio con `providedIn: 'root'` y tipado HTTP
   - rutas lazy-loaded
4. Registrar la ruta lazy-loaded en `src/app/app.routes.ts`.
5. Crear Story en Jira con `createJiraIssue` (resumen: feature creada, descripción técnica mínima).
6. Crear página inicial en Confluence con `createConfluencePage` (alcance, rutas, componentes y servicio principal).
7. Validar importaciones, build/lint si el usuario lo pide o si hubo cambios extensos.

## Reglas de generación

- Componente principal con `standalone: true` y estrategia `OnPush`.
- Preferir `inject()` para dependencias.
- Servicios con manejo de errores (`catchError`) y cache (`shareReplay`) cuando aplique.
- Mantener la nomenclatura coherente:
  - Clase: `PascalCase` (ej. `ProductManagementComponent`)
  - Archivo/ruta: `kebab-case` (ej. `product-management.component.ts`)

## Prompt de ejemplo

`Crea la feature de gestion de productos`
