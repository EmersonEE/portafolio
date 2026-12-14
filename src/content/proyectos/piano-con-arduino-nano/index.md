---
title: Piano con Arduino Nano
description: Piano electrónico de 8 teclas basado en Arduino Nano, con 8 LEDs indicadores de estado y salida dedicada para buzzer capaz de reproducir 8 notas o efectos distintos.
date: 2026-12-13
category: cliente
fabrication: artesanal
status: completado
featured: false
kicad_path: /home/emerson/Documentos/My_KiCad/Proyectos_KiCad/piano_arduinonano/docs
specifications:
  layers: 1
  type: FR-4
  software: KiCad
  microcontroller: Arduino Nano
technologies:
- KiCad
- Arduino
- Arduino Nano
tags:
- KiCad
- Arduino
- Audio
- Didáctico
- Artesanal
kicad:
  render3dAlt: ./kicad/3d-alt.png
  render3d: ./kicad/3d.png
  schematic: ./kicad/esquematico.png
  overlay: ./kicad/overlay.png
  pcbTop: ./kicad/pcb-top.png
  pcbBottom: ./kicad/pcb-bottom.png
realPhotos:
- ./fotos/01-2026-08-26-17-06-38-057.jpg
- ./fotos/02-2026-08-26-17-20-35-456.jpg
- ./fotos/03-2026-08-26-17-57-25-847.jpg
objective: Diseñar una placa didáctica compacta para Arduino Nano con 8 pulsadores táctiles, retroalimentación visual individual por LED y salida de audio para buzzer.
challenges: Distribuir 8 pulsadores, 8 LEDs con sus resistencias y el Arduino Nano en una sola capa de cobre manteniendo una disposición ergonómica tipo teclado.
solutions: Se agruparon las entradas `SW1–SW8` en los pines digitales `D2–D9` con pull-up interno del microcontrolador y las salidas `D1–D8` en los pines analógicos/digitales `A0–A7` con resistencias limitadoras de 330 Ω.
---

## Distribución de hardware

- **Controlador:** `Arduino Nano v3.x` montado sobre zócalo/headers en la placa.
- **Entradas:** 8 pulsadores (`SW1–SW8`) conectados entre `D2–D9` y `GND`.
- **Salidas:** 8 LEDs indicadores (`D1–D8`) con resistencias de 330 Ω y conector `J1` (`OUT_BUZZER` en `D10`) para transductor piezoeléctrico o buzzer.
