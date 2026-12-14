---
title: PWM 555 SMD
description: Oscilador y driver de LEDs basado en temporizador 555 en montaje superficial (SOIC-8), con transistor MMBT3904 y pasivos 0805 fabricado artesanalmente en una capa.
date: 2026-12-13
category: artesanal
fabrication: artesanal
status: completado
featured: false
kicad_path: /home/emerson/Documentos/My_KiCad/Proyectos_KiCad/555_SMD/docs
specifications:
  layers: 1
  type: FR-4
  software: KiCad
  microcontroller: NE555 (SOIC-8)
technologies:
- KiCad
- NE555
- SMD
- MMBT3904
tags:
- KiCad
- '555'
- SMD
- Artesanal
kicad:
  render3dAlt: ./kicad/3d-alt.png
  render3d: ./kicad/3d.png
  schematic: ./kicad/esquematico.png
  overlay: ./kicad/overlay.png
  pcbTop: ./kicad/pcb-top.png
  pcbBottom: ./kicad/pcb-bottom.png
realPhotos:
- ./fotos/01-2026-04-13-20-51-22-492.jpg
- ./fotos/02-2026-04-13-20-55-07-432.jpg
- ./fotos/03-2026-04-13-21-03-38-909.jpg
- ./fotos/04-2026-04-13-21-15-15-700.jpg
- ./fotos/05-2026-04-13-21-53-31-865.jpg
- ./fotos/06-2026-04-13-21-53-59-448.jpg
- ./fotos/07-2026-04-13-21-54-21-727.jpg
objective: Validar el diseño, atacado químico y soldadura manual de componentes SMD en encapsulados 0805, SOT-23 y SOIC-8 sobre una placa artesanal de una cara.
challenges: Lograr pistas finas y pads definidos para el integrado SOIC-8 y el transistor SOT-23 sin cortocircuitos durante la transferencia térmica ni al soldar sin máscara antisoldante.
solutions: Se dimensionaron huellas con margen cómodo para soldadura manual con cautín y flux, manteniendo el circuito compacto alimentado a 5V con 4 ramas de LEDs de colores.
---

## Arquitectura del circuito

- **Oscilador:** Temporizador `555` (`U1`, SOIC-8) configurado con resistencias `1 kΩ`, `150 kΩ` y capacitor `10 µF` para generar el tren de pulsos.
- **Etapa driver:** Transistor SMD `MMBT3904` (`Q1`, SOT-23) con resistencia de base de `1 kΩ`.
- **Carga:** Cuatro ramas paralelas de 2 LEDs en serie (rojo, verde, azul y amarillo) limitadas por resistencias de `100 Ω` desde el riel de `5V`.
