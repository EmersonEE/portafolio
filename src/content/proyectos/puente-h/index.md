---
title: Puente H con Transistores
description: Puente H discreto de una capa con cuatro transistores NPN 2N3904 y diodos 1N4007, equipado con pulsadores e interruptores SPST para invertir el giro de un motor DC.
date: 2026-12-13
category: cliente
fabrication: artesanal
status: completado
featured: false
kicad_path: /home/emerson/Documentos/My_KiCad/Proyectos_KiCad/Puente_H_Transistores/docs
specifications:
  layers: 1
  type: FR-4
  software: KiCad
technologies:
- KiCad
- 2N3904
- BJT
- Control de Motores
tags:
- KiCad
- BJT
- Motores
- Potencia
- Artesanal
kicad:
  render3dAlt: ./kicad/3d-alt.png
  render3d: ./kicad/3d.png
  schematic: ./kicad/esquematico.png
  overlay: ./kicad/overlay.png
  pcbTop: ./kicad/pcb-top.png
  pcbBottom: ./kicad/pcb-bottom.png
realPhotos:
- ./fotos/01-2026-10-19-13-39-58-769.jpg
- ./fotos/02-2026-10-19-13-40-01-911.jpg
objective: Construir un driver bidireccional discreto para motor DC de baja potencia con control manual directo mediante pulsadores momentáneos o interruptores fijos.
challenges: Proteger los transistores BJT contra las corrientes inversas generadas al conmutar o frenar la carga inductiva del motor.
solutions: Se incorporaron cuatro diodos de rueda libre `1N4007` en antiparalelo sobre cada transistor (`Q1–Q4`) y resistencias de base de 1 kΩ para limitar la corriente de disparo desde `IN_A` e `IN_B`.
---

## Arquitectura del circuito

- **Etapa de potencia:** Puente H con 4 transistores `2N3904` (`Q1–Q4`) y 4 diodos `1N4007` (`D1–D4`) conectados entre `VCC`, `GND` y la bornera `MOTOR`.
- **Control de dirección:** Dos ramas paralelas por canal (`SW1`/`SW2` para `IN_A` y `SW3`/`SW4` para `IN_B`) combinando pulsadores e interruptores SPST.
- **Alimentación:** Bornera de tornillo `J1` (`VIN`/`GND`).
