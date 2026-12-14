---
title: Amplificador de Señal
description: Módulo compacto en formato DIP-20 basado en el arreglo Darlington ULN2803 para amplificar señales lógicas de entrada y manejar cargas de mayor corriente mediante regletas laterales.
date: 2026-12-13
category: cliente
fabrication: artesanal
status: completado
featured: false
kicad_path: /home/emerson/Documentos/My_KiCad/Proyectos_KiCad/EXPANSOR_DIP20
specifications:
  layers: 1
  type: FR-4
  software: KiCad
  microcontroller: ULN2803
technologies:
- KiCad
- ULN2803
- Darlington
tags:
- KiCad
- ULN2803
- Driver
- Artesanal
kicad:
  render3dAlt: ./kicad/3d-alt.png
  render3d: ./kicad/3d.png
  schematic: ./kicad/esquematico.png
  overlay: ./kicad/overlay.png
  pcbTop: ./kicad/pcb-top.png
  pcbBottom: ./kicad/pcb-bottom.png
realPhotos:
- ./fotos/01-2026-08-09-17-08-39-105.jpg
- ./fotos/02-2026-08-09-17-09-21-819.jpg
objective: Proveer una etapa adaptadora y amplificadora de señal de fácil inserción en protoboard o cableado directo mediante pines header para aislar y reforzar salidas digitales débiles.
challenges: Diseñar un ruteo limpio de una sola capa que exponga las 20 terminales sin cruces de pistas ni puentes externos.
solutions: Se distribuyeron dos conectores hembra/macho de 10 pines (`J1` y `J2`) alineados simétricamente a ambos lados del encapsulado DIP-20 para mantener una conexión directa pin a pin.
---

## Detalles del diseño

- **Formato:** Encapsulado `DIP-20` con dos regletas laterales `1x10` (`J1` y `J2`) para entrada y salida de señales.
- **Aplicación:** Interfaz de potencia para microcontroladores y circuitos lógicos que requieren amplificación de corriente por canal.
