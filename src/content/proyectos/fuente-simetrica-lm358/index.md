---
title: Fuente Simétrica LM358
description: Fuente de alimentación simétrica de doble capa con rectificación puente BR32, divisor con amplificador operacional LM358 y etapa de potencia complementaria TIP41C/TIP42C.
date: 2026-12-13
category: cliente
fabrication: artesanal
status: completado
featured: false
kicad_path: /home/emerson/Documentos/My_KiCad/Proyectos_KiCad/FUENTE_SIMETRICA_LM358/docs
specifications:
  layers: 2
  type: FR-4
  software: KiCad
  microcontroller: LM358
technologies:
- KiCad
- LM358
- TIP41C / TIP42C
- Fuente Simétrica
tags:
- KiCad
- Analógica
- Fuente
- OpAmp
- Artesanal
kicad:
  render3dAlt: ./kicad/3d-alt.png
  render3d: ./kicad/3d.png
  schematic: ./kicad/esquematico.png
  overlay: ./kicad/overlay.png
  pcbTop: ./kicad/pcb-top.png
  pcbBottom: ./kicad/pcb-bottom.png
realPhotos:
- ./fotos/01-2026-09-10-15-14-55-380.jpg
- ./fotos/02-2026-09-10-15-15-02-326.jpg
- ./fotos/03-2026-09-10-15-30-58-344.jpg
- ./fotos/04-2026-09-10-15-50-54-031.jpg
- ./fotos/05-2026-09-10-16-56-37-811.jpg
- ./fotos/06-2026-09-10-17-00-30-582.jpg
- ./fotos/07-2026-09-10-17-16-51-424.jpg
- ./fotos/08-2026-09-10-17-16-55-370.jpg
- ./fotos/09-2026-09-10-19-26-57-170.jpg
- ./fotos/10-2026-09-10-19-27-03-672.jpg
objective: Obtener rieles simétricos (+V, GND virtual, -V) a partir de una sola entrada de corriente alterna sin requerir transformador con derivación central, para alimentar circuitos con amplificadores operacionales.
challenges: Mantener estable el punto medio de tierra virtual (`GND_V`) ante cargas asimétricas en una placa compacta con capacitores electrolíticos de gran capacidad.
solutions: Se implementó un puente rectificador `BR32` con filtrado de `2 × 4700 µF / 35V`, un divisor resistivo referenciado por `LM358` y una etapa seguidora push-pull con `TIP41C`/`TIP42C` compensada mediante diodos `1N4148`.
---

## Arquitectura del circuito

- **Rectificación y filtrado:** Entrada AC en bornera `J1` hacia puente rectificador `BR32` (`D1`) y banco de capacitores `C1`, `C2` (`4700 µF / 35V`).
- **Referencia de tierra virtual:** Divisor de 10 kΩ (`R1`, `R2`, `C3`) seguido por amplificador operacional `LM358` (`U1A`).
- **Etapa de salida de potencia:** Par complementario `TIP41C` (`Q1`) y `TIP42C` (`Q2`) polarizado con `1N4148` (`D2`, `D3`) y capacitores de salida `4700 µF / 16V` hacia bornera `J2` (`+V`, `GND_V`, `-V`).
