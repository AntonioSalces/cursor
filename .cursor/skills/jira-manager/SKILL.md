---
name: jira-manager
description: >-
  Gestiona tickets de Jira desde Cursor: crear, buscar con JQL, editar y
  transicionar issues. Use when the user asks to create/update/find/move Jira
  issues in natural language.
---

# Jira Manager

## Objetivo

Permitir operar Jira sin salir de Cursor usando prompts en lenguaje natural.

## Workflow 1: Crear issues (`createJiraIssue`)

1. Pedir o confirmar:
   - `projectKey`
   - tipo (`Bug`, `Story`, `Task`)
   - `summary`
   - `description`
2. Crear issue con `createJiraIssue` y `contentFormat: "markdown"`.
3. Confirmar clave creada y enlace web del ticket.

## Workflow 2: Buscar issues (`searchJiraIssuesUsingJql`)

1. Traducir intención del usuario a JQL.
2. Ejecutar búsqueda con `searchJiraIssuesUsingJql`.
3. Devolver resultados resumidos: clave, resumen, estado, prioridad y asignado.

Ejemplos de intención:
- "mis tickets en progreso" -> `assignee = currentUser() AND status = "En curso"`
- "bugs abiertos del proyecto" -> `project = SCRUM AND issuetype = Bug AND status != Done`

## Workflow 3: Actualizar issues (`editJiraIssue`)

1. Confirmar clave (`SCRUM-XX`) y campos a modificar.
2. Editar campos soportados (descripción, prioridad, etiquetas, etc.) con `editJiraIssue`.
3. Confirmar cambios aplicados.

## Workflow 4: Transicionar issues (`getTransitionsForJiraIssue` + `transitionJiraIssue`)

1. Consultar transiciones disponibles.
2. Elegir la transición correcta según petición del usuario (por ejemplo, "Done"/"Listo").
3. Ejecutar `transitionJiraIssue`.
4. Confirmar nuevo estado.

## Buenas prácticas

- Si falta información, preguntar antes de ejecutar.
- No asumir proyecto o tipo cuando el prompt sea ambiguo.
- Mostrar siempre la clave final del issue y enlace de Jira.
