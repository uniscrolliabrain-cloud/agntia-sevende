# 01 — Fronteras, fuentes y registro de investigación S01
2026-12-05. Inventario documental; no auditoría de ejecución. Fuentes consultadas mediante GitHub. Los SHA siguientes identifican blobs README, no commits.

## Fuentes primarias
- agntia-coder/docs/01-ALCANCE-Y-SEPARACION-DE-CAPACIDADES.md — 6a61d2295f3644646a55b4a4544d77d780cf050a. Patrón padre/hijo: motor vs recursos especializados.
- agntia-coder/docs/04-VISION-EMPRESARIAL-ACADEMIAS-AGENTICAS-Y-CANTERA-DE-TALENTO.md — 5d785ffb784d61733739d431b03e18ff97535969. Fuente de visión educativa; no reproducir información reservada. Las decisiones posteriores del propietario prevalecen.
- agntia-iadev/curriculum/README.md — 96c5a67c3dd924d748a750bed2b7d8fd5ed598a0. 1.200 conceptos más 280; challenge y etapas son vistas, no duplicados.
- agntia-iadev/docs/architecture/KNOWLEDGE-ENGINE.md — 0d66097fefa26b0e5e53db608e1c8d4ebd06c37f. Fuente inmutable, índices, contexto citado, límites y stubs.
- Mandato y aclaraciones del propietario: fuente privada, no publicar íntegramente en repo público.

## Inventario README (main por defecto)
| Repo | Blob | Estado declarado y responsabilidad |
|---|---|---|
| agntia-marketing | 8a10d030f14a6a576a00307237e6fa7a1023c4d7 | 23 done/15 partial/4 blocked; campañas, segmentación, analítica; proveedores deshabilitados |
| agntia-ventas | 3d4532690a1775a85a5a9faab48c4ed3624dba4a | README declara documentación main y fábrica con código; verificar ramas antes de adoptar; CRM/CPQ/pipeline |
| agntia-clientes | 74aeb353cff1fd91ff4d26b2effb627eb39fb347 | skeleton, 114 tests reportados, sin proveedores ni instalación; atención y onboarding |
| agntia-formacion | 6f24f0eb835c1ea7c414c01f853284e6492ce676 | documentación 42 campañas; tutoría y evaluación |
| agntia-redes | e72d92a6980018e48088b50a2e0c4435020e5835 | paquete e instalador ensayado en clon; publicación social |
| agntia-branding | 4898b1548a4b21a11d6fe90974d9ba024953ad1b | implementación local, 131 tests reportados; marca |
| agntia-comunicacion | ae5f5fc82c5dbfaaf32e3cdf32d2f908969d0878 | documentación; comunicación corporativa |
| agntia-dise-o | c2528e7ae67a1b23ba7799ca1d1768d16385a216 | documentación; diseño |
| agntia-finanzas | 69688bc2dec77844019da68224b8cb896e661 | C01–05 fundaciones; sin capacidades de dominio habilitadas |
| agntia-gestoria | 6d39f9ce818d10f9197b4f63592b9010a6507f03 | aplicación descrita; gestión económica/fiscal |
| agntia-legal | eac5d70fdccdc7852a0aa21e2f0fafc257e3033e | implementación local parcial, sin proveedores |
| agntia-seguros | 73570b8e4f5b1be2f699467d824d146e02fb66d4 | documentación; sector seguros |
| agntia-ciberseguridad | af392abb78e72ef711d6067e1f2feb936079de60 | laboratorio integrado; producción deshabilitada |
| agntia-webstudio | 376f698cd9d7b91765aea04e1a0d5de3c286c679 | documentación; factoría web |
| agntia-iamotion | bbb8ae2441d8693ee038dc30d621d2ac46a389a0 | fase 1 en main, certificación pendiente |
| agntia-video | 00d1fc8f8f55e12dddcd9af64bc1ee03cc4e5e32 | MVP 0.4 declarado, edición/exportación |
| agnte-sandbox | 85755fc06840eaaedd9ec2c79ee7d38b76091c96 | contratos/fake provider, aislamiento Docker no certificado |

## Responsabilidad y duplicaciones
- Padre: identidad, autorización, kernel/runtime, memoria, grafo, motores RAG/skills/eventos y ejecución común. Verificar cada contrato real antes de instalar.
- SeVende: taxonomía de negocio, currículo, recursos especializados, metodología, ejercicios, herramientas propias, especificaciones de experiencia y criterios de calidad.
- Hermanos: capacidades operativas de dominio. No copiar motores de CRM, marketing, redes, atención, finanzas, audiovisual o formación si son reutilizables; un solapamiento de superficies no implica dos autoridades de efecto.
- Coder fabrica herramientas; SeVende especifica la necesidad profesional y pedagógica. No dependencias arbitrarias entre hermanos.
- Operador/tenant: datos comerciales reales, contratos, alumnos, remuneración, clientes, decisiones privadas y dogfooding. No almacenar en este repo público.
- Pendiente: inspección profunda de código y evidencias por módulo, ramas comerciales, inventario privado autorizado de dogfooding, versión de contratos del padre. No se han ejecutado tests ni comprobado instalación. S02 y S04 completan esas investigaciones focales.
