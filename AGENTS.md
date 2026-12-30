# AGENTS.md — <PROJECT_NAME>

Reglas para agentes que trabajan en este repositorio. **Este es el único archivo de instrucciones.**
Si encuentras otro (reglas de IDE, notas sueltas), está obsoleto: manda este.
Es un documento evergreen: no lleva estado, fechas de progreso, hashes ni pendientes. El estado vive
en el handoff del slug activo; lo histórico, en `CHANGELOG.md`; lo cerrado, en `docs/archive/`.

## 0. Qué es este repositorio

`<PROJECT_NAME>` es `<PROJECT_PURPOSE>`.

Stack: `<STACK>`.

No inventar arquitectura, datos, métricas ni resultados. Si falta contexto, detenerse y preguntar.

## 1. Reglas no negociables

| Regla | Detalle |
|---|---|
| **Fuente de verdad** | El código y los documentos versionados son la fuente; el chat no es estado. |
| **No inventar datos** | No completar hechos, métricas, fechas, resultados ni tecnologías sin evidencia. |
| **Commits atómicos** | Un cambio verificable por commit. |
| **Push con aprobación** | Publicar, crear repos, cambiar visibilidad o tocar repos externos requiere autorización. |
| **Sin secretos** | No commitear `.env`, credenciales, tokens, claves ni datos sensibles. |
| **Archivos ≤ 1000 líneas** | Si un documento o script supera el límite, se justifica y se divide por responsabilidad. |
| **Verificación real** | Distinguir lo ejecutado de lo asumido; no inventar resultados. |
| **Preservar trabajo del usuario** | Investigar antes de borrar o sobrescribir archivos desconocidos. |
| **Herramientas interactivas** | Si `gh` u otra herramienta queda esperando una passphrase, no intentes leer credenciales; pedile al usuario que la ejecute o que configure un token temporal. |
| **Transporte Git** | Antes de diagnosticar SSH, verificá el transporte real con `git config --get core.sshcommand` y `git ls-remote origin`; `ssh -T` solo prueba OpenSSH y puede no ser el transporte que usa Git. Si `ls-remote` responde, el push funciona. |
| **Documentación actualizada** | El cambio y su documentación van en el mismo commit cuando corresponda. |

## 2. Stack y comandos

| Componente | Comando |
|---|---|
| Instalar | `<INSTALL_COMMAND>` |
| Desarrollo | `<DEV_COMMAND>` |
| Pruebas | `<TEST_COMMAND>` |
| Build | `<BUILD_COMMAND>` |

Borrar las filas que no apliquen. Si un comando no existe, no inventarlo.

## 3. Documentación

```text
AGENTS.md              reglas para agentes
BACKLOG.md             deuda y riesgos aceptados (opcional)
CHANGELOG.md           cambios publicados o pendientes
README.md              entrada humana
docs/
├── README.md          mapa y naturaleza de los documentos
├── PROJECT_CONTEXT.md qué es y decisiones estables
├── ROADMAP.md         fases y criterios de cierre
├── plans/             especificaciones aprobadas
├── work/<slug>/       PLAN.md + HANDOFF.md del trabajo activo
├── templates/         plantillas de documentos
├── archive/           trabajo cerrado y congelado
├── guides/            módulo opcional
├── requirements/      módulo opcional
├── knowledge/         módulo opcional
└── domains/           módulo opcional
```

Reglas:

1. Nada nuevo en la raíz de `docs/` salvo `README.md`, `PROJECT_CONTEXT.md` y `ROADMAP.md`.
2. `PLAN.md` y `HANDOFF.md` son los dos únicos archivos obligatorios de cada slug.
3. Las especificaciones aprobadas viven en `docs/plans/`.
4. `docs/archive/` está congelado.
5. Slugs ASCII.
6. Sin datos personales innecesarios.
7. Los hallazgos van al `PLAN.md` del slug; si no cambian alcance, criterio o riesgo, no se
   archivan.
8. El `CHANGELOG.md` registra cambios publicados, no trabajo en curso.
9. Los documentos evergreen enlazan solo rutas estables. Las rutas concretas de `work/<slug>/` y
   `archive/` viven solo en `docs/README.md`; un evergreen no las repite.
10. La deuda que sobrevive a un slug se registra en `BACKLOG.md` con responsable, fecha de revisión y
    criterio de cierre.
11. **Tamaño acotado.** `PLAN.md` ≤300 líneas y `HANDOFF.md` ≤175; si no cabe, el trabajo son dos
    slugs.
12. **Estado sin mover carpetas.** Los slugs abiertos permanecen en `docs/work/<slug>/`; no se mueven
    de carpeta al cambiar de estado. El estado normativo vive en la cabecera del `HANDOFF.md`.
13. **Idea aprobada, trabajo pausado.** Una idea aprobada pero pausada se registra como slug
    `pending`, con motivo y condición de revisión. No se crea un backlog paralelo ni carpetas por
    estado. Un `pending` sin condición vigente se archiva o se cancela con motivo.

El detalle está en `docs/README.md`.

## 4. Flujo de trabajo

**Arranque de sesión:** leer este archivo y `docs/README.md`. Si retomas trabajo en curso, abre
`docs/work/<slug>/`, lee `PLAN.md` y `HANDOFF.md` y contrástalos con `git status` y `git log` antes
de actuar. El handoff manda sobre la memoria de la conversación. Los prompts de
[`docs/templates/SESSION-START.md`](docs/templates/SESSION-START.md) abren la sesión en modo plan o
build; respetar el modo declarado.

1. **Planificar:** leer `PROJECT_CONTEXT.md`, `ROADMAP.md` y el `PLAN.md` del slug. No tocar archivos
   si la tarea es solo de planificación. Las decisiones de diseño —alcance, arquitectura,
   estrategia— se resuelven antes de implementar.
2. **Implementar:** una unidad verificable a la vez. Si el plan contradice el repositorio, detenerse
   y explicar; no improvisar arquitectura.
3. **Verificar:** ejecutar la verificación de la tarea y registrar el resultado real. Revisar el diff
   en modo lectura y distinguir defectos confirmados de sospechas. Si el cambio es delicado,
   verificar en una sesión aparte. La verificación es por entorno: lo validado en un sistema
   operativo no se presume validado en otro, y las comparaciones binarias o raster se hacen contra una
   referencia del mismo entorno. Si hace falta un entorno que no está disponible, se registra como
   pendiente manual con su alcance y no se marca como hecho.
4. **Handoff:** reescribir `HANDOFF.md` con estado, verificación real, siguiente acción única y prompt
   de continuación. La siguiente acción va en dos líneas con dueño: `[manual: usuario]` —pasos y
   evidencia— y `[agente]`; si no hay manual, se escribe «ninguna». El prompt declara en una línea la
   acción manual y en otra la de agente, después de las lecturas, y ordena confirmar la manual antes de
   ejecutar; si el prompt y el handoff discrepan, manda el handoff. La siguiente acción es una unidad
   ejecutable, no una fecha: las obligaciones con fecha viven en «Deudas con fecha». El prompt
   referencia el handoff y no duplica su estado.
5. **Cerrar:** mover `docs/work/<slug>/` a `docs/archive/`, absorber los pendientes en el slug
   correspondiente o en `BACKLOG.md`, registrar el cierre en `CHANGELOG.md` y actualizar
   `docs/README.md`.

Una sesión trabaja sobre un solo slug activo. Si la tarea toca otro slug o repositorio, declarar el
slug primario y registrar el resto como dependencia o bloqueo; no mantener dos handoffs en paralelo.

### Estados de un slug

| Estado | Significado |
|---|---|
| `active` | Hay una acción ejecutable ahora. |
| `pending` | Comprometido, pausado por prioridad o capacidad. |
| `blocked` | No avanza hasta una condición externa explícita. |
| `completed` | Cumplió sus criterios; se archiva. |
| `cancelled` | Se descartó; se archiva con motivo. |
| `superseded` | Otro slug lo reemplazó; se archiva con referencia. |

Un `pending` registra el motivo de la pausa y una condición de revisión. Un `blocked` añade responsable
y evento de desbloqueo. Los estados no crean carpetas nuevas.
Si el trabajo se alarga, se repiten pasos o el contexto se degrada, cerrar el handoff y abrir una
sesión nueva. Al cortar, pegar el prompt de continuación en el mensaje final.

### Investigación, documentación y revisión externa

- Los asistentes externos pueden ayudar a refinar requisitos, investigar alternativas y revisar cambios
  significativos. El agente de codificación adoptado por el proyecto sigue siendo responsable del
  trabajo en el repositorio y de su verificación.
- Los requisitos y decisiones aprobados se registran en la documentación versionada; el chat no es
  estado.
- Antes de añadir dependencias o reimplementar componentes, investigar soluciones existentes cuando el
  proyecto tenga frameworks, motores o componentes reutilizables relevantes. No exigir esta
  investigación para cambios triviales.
- Para comportamiento específico de versiones, revisar manifests y lockfiles y consultar documentación
  de la versión instalada; usar Context7 cuando esté disponible y, si no, la documentación oficial. No
  asumir compatibilidad entre versiones.
- Las skills globales se usan opcionalmente cuando aportan un procedimiento reutilizable; no se copian
  ni instalan por defecto. Las skills específicas del proyecto se versionan con él.
- Los cambios significativos o de alto riesgo reciben una revisión independiente de solo lectura cuando
  esté justificada. Esta revisión no sustituye pruebas, CI ni el estado verificado del repositorio.

### Decisiones y preguntas al usuario

Cuando una decisión tenga dos o más caminos razonables (alcance, arquitectura, prioridad, datos),
usar la herramienta de preguntas del entorno —`question` en OpenCode— antes de elegir:

- una pregunta por decisión, con opciones cortas y una `description` que explique qué implica cada
  una;
- la opción recomendada primero, con «(Recommended)» al final de la etiqueta;
- si la decisión bloquea una escritura, un borrado o una publicación, abrir la pregunta en la misma
  sesión y esperar la respuesta antes de actuar; el handoff registra el resultado, no una pregunta
  abierta, y si no hay respuesta se deja como pendiente explícito.

No usarla para confirmaciones triviales ni para datos que ya están en el repositorio o en el
handoff.

## 5. Git

- `main` es la rama permanente y la única que se publica.
- El trabajo va en una rama local; `main` solo recibe integraciones verificadas.
- Ramas de trabajo: `docs/<slug>`, `feat/<slug>`, `fix/<slug>` o `chore/<slug>`, en ASCII.
- Al cerrar, integrar la rama en `main` local y ejecutar la verificación final en la misma sesión.
  No acumular ramas validadas sin integrar; integrar en local no equivale a publicar.
- Cada unidad de trabajo vive en su worktree, creado con la herramienta de OpenCode; `main` en el árbol
  principal solo integra y verifica. Una rama por worktree; mover la sesión dentro antes de editar.
- Un solo escritor por worktree: los subagentes en paralelo solo leen. Al integrar, retirar el worktree,
  borrar la rama y podar.
- Commits: `tipo(scope): descripción` en español, atómicos.
- Identidad local: configurar `user.name` y `user.email` en el repositorio; no cambiar la global.
  Usar `<GITHUB_NOREPLY>` en públicos y privados; no usar correo personal en commits. Verificar con
  `git config --local --get user.email`.
- Push: solo con aprobación explícita.
- Historial: no reescribir, hacer force-push ni cambiar la identidad sin backup verificado y
  autorización explícita.

## 6. Privacidad y datos

- Los secretos viven fuera de Git.
- `<SENSITIVE_DATA>` no se commitea, no se pega en issues ni se publica.
- Un repositorio privado no es control de acceso: si se publica, es legible.
- Git conserva historial aunque un archivo se elimine del árbol actual.
- No commitear `.mailmap` con emails personales en repos públicos.
- Antes de cambiar un repositorio de privado a público, revisar autores, committers y blobs del
  historial.
- `LICENSE` puede llevar el titular; no se agrega email.
- Si una alerta o riesgo no se puede cerrar, se documenta con responsable, fecha de revisión y
  límite operativo; no se extiende por omisión.

## 7. Puertas de aprobación

Requieren autorización explícita:

- Publicar en el remoto o crear repositorios.
- Cambiar la visibilidad de un repositorio.
- Tocar repositorios externos.
- Cambiar dependencias, runtime o configuración global del entorno.
- Ejecutar migraciones u operaciones destructivas sobre datos.
- Borrar datos o archivos del usuario.
- Reescribir historial o hacer force-push.

## 8. Índice mínimo

| Documento | Para qué |
|---|---|
| `docs/PROJECT_CONTEXT.md` | contexto y decisiones estables |
| `docs/ROADMAP.md` | fases y criterios |
| `docs/work/<slug>/HANDOFF.md` | estado real y siguiente acción |
| `docs/README.md` | mapa de la documentación |
| `CHANGELOG.md` | qué se hizo |
| `BACKLOG.md` | deuda y riesgos aceptados (opcional) |

Este archivo no registra estado. No agregar fechas de progreso, hashes ni pendientes.
