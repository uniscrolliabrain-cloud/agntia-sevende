# 02 — Stack, infraestructura e instalación técnica del middleware Agntia SeVende

Fecha: 2026-12-05. Especificación heredada de [Coder 02](https://github.com/uniscrolliabrain-cloud/agntia-coder/blob/ac22151b359c26cc9f7bf812ea9831ea870bca71/docs/02-STACK-INFRAESTRUCTURA-E-INSTALACION.md). El propietario ordena replicar su instalación, no investigar nuevamente el ecosistema. La evidencia histórica pertenece al original y no certifica SeVende.

## 1. Mandato
Primero instalabilidad; después capacidades; finalmente integración funcional y propagación real. Solo dependencia compilada, importable, versionada, verificable, reconocible y reversible. Ningún efecto, interfaz, CRM, curso, skill falsa, SOP de prueba, endpoint artificial ni cambio en agente.

## 2. Fuente canónica de la instalación
Coder main ac22151b359c26cc9f7bf812ea9831ea870bca71, árbol e63edaa5249ee22d070dc610c02d3c1b34b58097. La implementación real a clonar en el segundo macroturno prevalece sobre el árbol hipotético del documento histórico. Reutilizar exactamente package.json, tsconfig.json, tsconfig.build.json, manifests/distribution.json, src/{index,manifest,adapter}.ts, scripts/{common,pack-parent,verify-parent,install-parent}.mjs, tests/package.test.mjs y .gitignore con las sustituciones de identidad necesarias. No reescribir los algoritmos ni ampliar dependencias. El original observado no contiene lockfile ni workflow; no simular su existencia. Generar lockfile y ejecutar gates solo si existe entorno adecuado, registrando diferencias explícitamente.

## 3. Stack real del padre y elección del stack del hijo

Referencia histórica heredada de Coder, no nueva inspección: [package.json](https://github.com/uniscrolliabrain-cloud/agente/blob/main/package.json), [pnpm-workspace.yaml](https://github.com/uniscrolliabrain-cloud/agente/blob/main/pnpm-workspace.yaml), [apps/web/package.json](https://github.com/uniscrolliabrain-cloud/agente/blob/main/apps/web/package.json), blob 4d14be6da927228021811c9c873f98def969165a para el último; árbol main observado a2c43e1954c855fc597876d7064d533bda40239f. Revalidar HEAD y versiones antes de ejecutar.

| Capa | Padre observado | Decisión propuesta para hijo ahora |
|---|---|---|
| Lenguaje | TypeScript ~5.9.2, ESM | TypeScript ESM estricto, alineado a consumidor |
| Node | engines >=22.6.0 | Node 22, misma restricción mínima; fijar versión CI tras verificar compatibilidad |
| Gestor | pnpm 11.19.0 | pnpm 11.19.0, lockfile propio, frozen-lockfile |
| Validación | Zod ^4.1.0 | Zod 4 únicamente si necesario para manifiesto; compatible con padre, sin Zod 3 |
| HTTP | Hono ^4.11.4 / @hono/node-server | No servidor ni router ahora; Hono solo si futura interfaz real lo exige |
| Pruebas | tsx, node:test, c8 | node:test/tsx, pruebas de empaquetado/import y contrato técnico; cobertura según necesidad |
| Lint | Biome ^2.4.0 | Biome compatible |
| Persistencia | pg ^8.16.3, PGlite ^0.3.14 | Ninguna base propia ni migraciones ahora |
| React/UI | React 18.3, Vite 5.4, Tailwind 3.4, lucide-react | Sin frontend propio ni dependencia React en paquete mínimo |
| Eventos/reactividad | rxjs 7.8.1 y bus del padre | No bus paralelo, ni dependencia rxjs sin necesidad |
| Distribución | workspace apps/*, packages/*, workspaces/*; file:vendor/agntia-ciberseguridad-0.1.0-alpha.2.tgz | Tarball compilado, versionado y fijado por digest, consumible mediante file: en padre |
| Motores LLM y Computer | apps/server/src/code, apps/computer | Ningún motor, VM, worker, Dockerfile o cliente LLM nuevo |

Elegir el mínimo: TypeScript + Node + pnpm + pruebas + empaquetado; Zod solo para validación técnica justificada. Las versiones exactas de dependencias deben verificarse y quedar en el lockfile. No actualizar dependencias transversales del padre para acomodar al hijo. No elegir todavía stacks para aplicaciones generadas: pertenecen a C01 y a las futuras capacidades, no al stack de distribución.


## 4. Infraestructura reutilizada
La infraestructura común reside en agente. SeVende no crea servidor, base de datos, VM, worker, bus, inferencia, OAuth, facturación, DNS ni frontend. GitHub almacena fuentes; el paquete se distribuye compilado al consumidor autorizado. La suite futura no se confunde con el paquete instalable.

## 5. Estructura mínima exacta
```text
agntia-sevende/
  .gitignore
  package.json
  tsconfig.json
  tsconfig.build.json
  manifests/distribution.json
  src/{index,manifest,adapter}.ts
  scripts/{common,pack-parent,verify-parent,install-parent}.mjs
  tests/package.test.mjs
```
Paquete privado @agntia/sevende 0.1.0, ESM, Node >=22.6.0, pnpm 11.19.0, TypeScript 5.9.2, exports tipados, allowlist dist/manifiesto/README. Reproducir scripts reales de Coder. No añadir Zod, Biome, Hono o React por anticipado si el original no los utiliza. Mantener el contrato de instalación y la ausencia de efectos de importación.

## 6. Manifiesto de distribución y estados

Especificación propuesta, no esquema nativo del padre ni nuevo lenguaje de capacidades. Campos mínimos: schemaVersion, repository, packageName, version, hostCompatibility (referencia a baseline/rango a comprobar), entrypoints, artifacts (rutas, hashes), build provenance (commit fuente y versión de herramientas, fijados en evidencia de release). Sin secretos, IDs reales de cliente, permisos concedidos, dependencias funcionales inventadas ni catálogo falso. No autorreferenciar el SHA del propio commit dentro de su fuente; el manifiesto generado de release puede incorporar el commit fuente y el digest del tarball como evidencia externa. No introducir el digest del tarball dentro del mismo tarball.

La instalación técnica se describe con evidencias distinguibles: fuente declarada, build verificado, artefacto empaquetado, consumidor limpio verificado, dependencia instalada en padre verificada. Estados de conexión, publicación, habilitación y ejecución quedan fuera de alcance y no deben deducirse de estos resultados. Si se usan los términos históricos DECLARED / INSTALLED / CONNECTED / VERIFIED / ENABLED, indicar qué objeto se verifica (paquete frente a capacidad) y no afirmar CONNECTED o ENABLED ahora.


## 7. Contratos del padre y bloqueo
La inspección histórica de Coder describe child-inventory, child-selection, child-bindings, CapabilityContract, registry, domain-publication y provisionadores. Consultar sección 7 del original para rutas y blobs. No atribuir sus conclusiones al HEAD actual sin comprobarlo. No alterar inventario cerrado, selección, bindings, grafo ni publicación para admitir SeVende. Una dependencia técnica no implica admisión funcional ni autoridad.

## 8. Superficie UX
No diseñar ni modificar ninguna superficie en esta fase. No trasladar el chat de coding a SeVende. La futura superficie comercial será definida por el propietario; instalar no requiere demostrar nada visualmente.

## 9. Procedimiento técnico de instalación propuesto

### P0 — Baseline
Releer package.json y lockfile de ambos repos, HEAD, rama, políticas CI y cambios concurrentes. Determinar dónde consume el padre el paquete (raíz servidor u otro workspace real). No tocar ramas de CODE PMV ni trabajo concurrente. Documentar SHA y rutas. Si faltan permisos o tooling, marcar BLOCKED.

### P1 — Paquete mínimo en el hijo
Crear los archivos técnicos del apartado 5. Exportar solo metadatos y frontera de consumo sin efectos. Declarar private:true, type:module, engines compatibles, packageManager, exports tipados, files allowlist y scripts build/typecheck/test/pack:parent/verify:parent. No usar lifecycle que ejecute instalaciones externas o código no necesario. No añadir capabilities de prueba.

### P2 — Build y distribución
En entorno Node/pnpm fijado, ejecutar pnpm install --frozen-lockfile (tras generar inicialmente el lockfile), pnpm typecheck, pnpm test, pnpm build. Verificar dist JS y declaraciones, exports, ausencia de imports de fuentes locales y secretos. Generar tarball con pnpm pack mediante script propio, checksum SHA256 y evidencia del commit fuente, versión, herramientas y dependencias. Inspeccionar contenido del tarball y excluir caches, env, tests privados, credenciales y artefactos innecesarios. No publicar a npm. Estos comandos son objetivos de implementación, no resultados ejecutados.

### P3 — Consumidor limpio
Crear proyecto temporal externo con Node/pnpm y configuración TS compatible, strict y skipLibCheck:false. Instalar exclusivamente el tarball, importar entrypoints y typecheck; comprobar metadatos, versión, compatibilidad y ausencia de side effects de importación. Probar actualización y retirada; evitar dependencias accidentales del monorepo. Registrar comandos, salida y evidencia. No utilizar un mock que represente falsamente integración con agente.

### P4 — Ensayo en copia desechable del padre
Solo después de P3. Usar revisión del padre fijada, comparar baseline previo; añadir tarball en vendor con nombre exclusivo, referencia file: al artefacto desde el consumidor servidor real y actualizar lockfile reproduciblemente. El precedente ciberseguridad acredita el patrón file:, no autoriza copiar versiones o su implementación. No modificar configuración de permisos, inventario, dominio, runtime, endpoints, UI, VM ni features. Verificar instalación y resolución de módulo, typecheck/build focal y pruebas de regresión aplicables; comparar con baseline. No reparar fallos preexistentes ni esconderlos. Probar reinstalación idempotente y rollback mediante retirada de la dependencia, artefacto y cambios de lockfile propios.

### P5 — Instalación efectiva en agente
Solo con autorización de escritura explícita sobre el padre y con gates P0–P4 evidenciados. Integrar exclusivamente los cambios mínimos de dependencia/artefacto/lockfile y, si realmente necesario, un punto técnico de importación sin efectos; revisar hunks antes de aplicar. No modificar los órganos receptores, ni crear un endpoint health ficticio. No auto-mergear cambios incompatibles o ajenos. Verificar que la versión instalada coincide con artefacto y que el padre no se rompe. No desplegar ni activar servicios. Una ejecución desde API GitHub sin entorno de build no prueba P2–P5.

### P6 — Actualización y retirada
Usar versión y digest nuevos, comprobar compatibilidad y repetir gates. No actualizar desde main flotante ni ejecutar hooks remotos arbitrarios. Mantener evidencia de versión anterior. Retirar solo cambios propios y preservar cambios concurrentes. No borrar datos o trabajo de clientes; esta fase no los crea.

## 10. Criterios de aceptación y evidencia

| Gate | Condición verificable |
|---|---|
| G0 | Baseline y alcance registrados; sin cambios ajenos |
| G1 | Paquete ESM compilado con declaraciones, typecheck/tests técnicos |
| G2 | Tarball reproducible o diferencias de empaquetado explicadas, SHA256 y procedencia, contenido limpio |
| G3 | Consumidor temporal instala/importa/typecheck; sin efectos de importación |
| G4 | Copia desechable de agente resuelve paquete y conserva baseline; lockfile coherente |
| G5 | Si autorizado, dependencia efectiva en padre y regresión técnica verificada |
| G6 | Reinstalación/actualización/retirada comprobadas sin romper consumidor |

Estados PASS / FAIL / BLOCKED / NOT_RUN / NOT_VERIFIED por gate. GO técnico solo para el alcance realmente probado. Si únicamente G1–G3 pasan, decir paquete consumible, no instalado en agente. Si G5 no se ejecuta, no afirmar instalación efectiva. Si no existe infraestructura especializada de SeVende, no afirmar conexión, propagación o habilitación. Evidencias: SHA fuente, versión Node/pnpm, comandos exactos, exit codes, hashes, diff, resultados y fallos preexistentes. No publicar secretos.

## 11. Trabajo expresamente aplazado

No desarrollar aún las arquitecturas funcionales, boilerplates, skills, RAG, SOPs, campañas de fabricación, ontología, domains, policies, features, selección inteligente, compilación contextual, ejecución, auditorías de producto, memoria ni propagación. Se desarrollarán en las futuras campañas que definirá el propietario, con sus contratos reales. La especificación de instalación no predetermina su forma. Después se estudiará, caso por caso, cómo los recursos reales se admiten y propagan por el padre sin inventar semántica. No desarrollar empresa operadora, suscripciones, SaaS, landing ni subdominio ahora.


## 12. Estado
Documento publicado como especificación. Paquete, build, tarball, consumidor limpio, ensayo en padre e instalación efectiva: NOT_RUN en este macroturno. Segundo macroturno: clonar técnicamente el original fijado, verificar diferencias y publicar el árbol reservado. No modificar agente.
