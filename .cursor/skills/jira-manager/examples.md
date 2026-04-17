# Consultas JQL utiles

## Mi sprint actual

```jql
sprint in openSprints() AND assignee = currentUser()
```

## Bugs abiertos del proyecto

```jql
project = SCRUM AND issuetype = Bug AND status != Done
```

## Issues de frontend

```jql
project = SCRUM AND labels = frontend
```

## Creadas esta semana

```jql
project = SCRUM AND created >= startOfWeek()
```

## Bloqueantes

```jql
project = SCRUM AND priority = Highest AND status != Done
```
