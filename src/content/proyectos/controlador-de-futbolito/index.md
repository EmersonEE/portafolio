---
title: Controlador de Futbolito
description: PCB principal que coordina cuatro contadores digitales mediante comparador de magnitud 74LS85, compuertas lógicas TTL y base de tiempo ICM7555 para gestionar marcadores y estados del juego.
date: 2026-12-13
category: cliente
fabrication: artesanal
status: completado
featured: false
kicad_path: /home/emerson/Documentos/My_KiCad/Proyectos_KiCad/E1_Principal/docs
specifications:
  layers: 1
  type: FR-4
  software: KiCad
technologies:
- KiCad
- ICM7555
- 74LS85
- Compuertas TTL
tags:
- KiCad
- '555'
- TTL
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
- ./fotos/01-2026-10-15-14-05-21-591.jpg
- ./fotos/02-2026-10-15-16-46-00-555.jpg
- ./fotos/03-2026-10-15-16-46-05-902.jpg
- ./fotos/04-2026-10-15-16-46-09-302.jpg
- ./fotos/05-2026-10-15-16-46-12-020.jpg
objective: Centralizar la lectura y comparación lógica de cuatro módulos contadores para determinar condiciones de igualdad o ventaja entre equipos sin utilizar microcontrolador.
challenges: Rutear múltiples buses de 4 bits y señales de comparación en una sola capa manteniendo orden en los conectores hacia los módulos externos.
solutions: Se empleó un comparador de magnitud de 4 bits `74LS85` acompañado de compuertas `74LS32` (OR), `74LS08` (AND) y `74LS04` (NOT), junto con un temporizador `ICM7555` y un DIP switch de selección.
---

## Bloques del sistema

- **Base de tiempo y disparo:** Temporizador `ICM7555` (`U1`) con pulsadores de control (`SW1`, `SW3`), interruptor DIP (`SW2`) e inversor `74LS04`.
- **Comparación y lógica:** Comparador de 4 bits `74LS85` (`U6`) y matriz de compuertas `74LS32` / `74LS08` con 4 LEDs indicadores de estado (`D2–D5`).
- **Interfaz modular:** Conectores `J2–J6` para recibir las salidas BCD de los contadores y devolver señales de habilitación/control.
