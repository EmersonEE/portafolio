---
title: Marcador Electrónico +1 +2 +3
description: Marcador digital con tres pulsadores para sumar +1, +2 o +3 puntos mediante temporizadores NE555, contadores CD4017, lógica TTL (74LS90/74LS47) y doble display de 7 segmentos.
date: 2026-12-13
category: cliente
fabrication: artesanal
status: completado
featured: false
kicad_path: /home/emerson/Documentos/My_KiCad/Proyectos_KiCad/Marcador_Temporizador/docs
specifications:
  layers: 1
  type: FR-4
  software: KiCad
  microcontroller: Lógica TTL / CMOS
technologies:
- KiCad
- NE555
- CD4017
- 74LS90
- 74LS47
- Compuertas TTL
tags:
- KiCad
- NE555
- TTL
- CD4017
- Electrónica Digital
- Artesanal
kicad:
  render3dAlt: ./kicad/3d-alt.png
  render3d: ./kicad/3d.png
  schematic: ./kicad/esquematico.png
  overlay: ./kicad/overlay.png
  pcbTop: ./kicad/pcb-top.png
  pcbBottom: ./kicad/pcb-bottom.png
realPhotos:
- ./fotos/01-2026-10-27-20-13-29-959.jpg
- ./fotos/02-2026-10-28-08-20-13-487.jpg
- ./fotos/03-2026-10-28-08-20-19-454.jpg
- ./fotos/04-2026-10-28-08-20-24-691.jpg
- ./fotos/05-2026-10-28-09-07-00-076.jpg
- ./fotos/06-2026-10-28-09-07-04-522.jpg
- ./fotos/07-2026-10-28-09-07-10-073.jpg
- ./fotos/08-2026-10-28-11-24-40-812.jpg
- ./fotos/09-2026-10-28-11-24-55-080.jpg
- ./fotos/10-2026-10-28-11-24-59-512.jpg
- ./fotos/11-2026-10-28-12-38-05-398.jpg
- ./fotos/12-2026-10-28-12-38-16-348.jpg
- ./fotos/13-2026-10-28-13-55-59-749.jpg
- ./fotos/14-2026-10-28-14-04-39-560.jpg
- ./fotos/15-2026-10-28-14-09-27-055.jpg
- ./fotos/16-2026-10-28-14-10-55-338.jpg
- ./fotos/17-2026-10-28-20-23-46-806.jpg
- ./fotos/18-2026-10-29-19-33-37-592.jpg
objective: Implementar un marcador deportivo de dos dígitos capaz de incrementar en 1, 2 o 3 unidades por cada pulsación usando electrónica digital discreta sin microcontrolador.
challenges: Generar ráfagas exactas de 1, 2 o 3 pulsos de reloj sin rebotes mecánicos ni colisiones al contar en cascada entre unidades y decenas.
solutions: Se emplearon temporizadores `NE555P` para acondicionamiento y oscilación junto con dos contadores secuenciales `CD4017` que detienen el tren de pulsos tras alcanzar el conteo deseado (2 o 3), sumando sus salidas mediante compuertas OR `74LS32` hacia la etapa `74LS90` + `74LS47`.
---

## Bloques del diseño

- **Generadores de pulsos (+1, +2, +3):** Etapas monoestables/astables con `NE555P` y contadores `CD4017` (`U1`, `U4`) con auto-reset vía compuertas `74LS32` y `74LS04`.
- **Conteo y decodificación:** Dos contadores BCD `74LS90` en cascada (`U6`, `U13`) y decodificadores `74LS47` (`U12`, `U14`).
- **Visualización:** Dos displays de 7 segmentos de ánodo común `LTS-6960HR` con pulsador de reinicio (`SW4`).
