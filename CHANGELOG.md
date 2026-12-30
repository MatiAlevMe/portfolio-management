# Changelog

Registra cambios publicados o pendientes de publicación. No es un tablero de trabajo: el estado vive
en el handoff del slug activo y lo histórico en este archivo.

## Publicado — 2026-12-29

### Changed

- `AGENTS.md` §3: reglas 12 y 13. Los slugs abiertos no se mueven de carpeta y el estado vive en el
  handoff; una idea aprobada pero pausada se registra como slug `pending`, sin backlog paralelo ni
  carpetas por estado.
- `AGENTS.md` §4: tabla de estados (`active`, `pending`, `blocked`, `completed`, `cancelled`,
  `superseded`) con lo que debe registrar cada uno.

### Notes

- Alinea la plantilla con la práctica del hub; no cambia el modelo de backlog propio del repositorio.

## Publicado — 2026-12-27

### Changed

- `AGENTS.md` §4: subsección «Investigación, documentación y revisión externa». Cubre asistencia
  externa acotada, decisiones en documentación versionada, investigación de alternativas antes de
  adoptar dependencias, documentación consciente de versiones con Context7, skills globales opcionales
  y revisión independiente de solo lectura sin sustituir pruebas ni CI.
- Publicado en `origin/main`; rama local mergeada eliminada.

## Pendiente — 2026-12-02

### Changed

- `AGENTS.md`: regla para no leer credenciales cuando una herramienta interactiva espera una
  passphrase; pedir al usuario que la ejecute o configure un token temporal.

## Publicado — 2026-12-01

### Changed

- `docs/work/agent-tooling-research/`: research sanitizado; sin nombres de repos privados, empleadores
  ni rutas locales.
- `AGENTS.md` y `ADOPTING.md`: la identidad local exige noreply de GitHub en públicos y privados.
- `docs/templates/SESSION-START.md`: aclarado el modelo de un slug por repositorio y sesión.
- Publicado en `origin/main`; rama local mergeada eliminada.

### Cierre

- Aprobación de trials y presupuesto.
- Extracción de la guía durable al cerrar el slug.

## Publicado — 2026-11-30

### Added

- `docs/templates/SESSION-START.md`: prompt para trabajo puntual sin slug, con rama local, commits
  atómicos, verificación real y límite para abrir un slug si el alcance crece.

## Publicado — 2026-11-24

### Added

- `BACKLOG.md` opcional para deuda, riesgos aceptados e ideas diferidas, con responsable, fecha de
  revisión y criterio de cierre.
- Nota de ciclo de vida y enlaces en `docs/README.md`: solo el mapa conoce rutas concretas de
  `work/<slug>/` y `archive/`.
- Plantilla inicial.

### Changed

- `AGENTS.md` agrega la regla de enlaces estables y el destino de la deuda que sobrevive a un slug.
- `AGENTS.md` documenta el cierre del slug, la siguiente acción con dueño `[manual]`/`[agente]` y los
  límites de `PLAN.md` y `HANDOFF.md`.
- `ADOPTING.md` agrega la guía para migrar un repositorio existente.
- Las plantillas de PLAN y HANDOFF reflejan los límites y el dueño de la siguiente acción.
- `README.md` y `ADOPTING.md` documentan el backlog opcional y su verificación.