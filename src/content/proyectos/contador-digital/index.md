---
title: Contador Digital 0-9
description: Módulo contador decimal de 0 a 9 de doble capa implementado con lógica TTL 74LS90, decodificador 74LS47, compuerta OR 74LS32 y display de 7 segmentos con salida de conteo BCD.
date: 2026-12-13
category: cliente
fabrication: artesanal
status: completado
featured: false
kicad_path: /home/emerson/Documentos/My_KiCad/Proyectos_KiCad/Contador_E1_P1/docs
specifications:
  layers: 2
  type: FR-4
  software: KiCad
technologies:
- KiCad
- 74LS90
- 74LS47
- 74LS32
- Compuertas TTL
tags:
- KiCad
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
- ./fotos/01-2026-10-14-21-15-11-776.jpg
- ./fotos/02-2026-10-14-21-15-17-065.jpg
- ./fotos/03-2026-10-14-21-33-40-314.jpg
- ./fotos/04-2026-10-15-08-04-29-829.jpg
- ./fotos/05-2026-10-15-08-04-35-116.jpg
- ./fotos/06-2026-10-15-08-04-41-842.jpg
- ./fotos/07-2026-10-15-14-04-32-963.jpg
- ./fotos/08-2026-10-15-14-05-04-644.jpg
objective: Construir un módulo contador modular de un dígito (0–9) que funcione de forma autónoma con pulsador o enlazado a una placa controladora principal mediante sus salidas BCD y líneas de control.
challenges: Reducir el tamaño de la placa al ancho del display manteniendo desacoplamiento de alimentación estable y conectores accesibles para cascada.
solutions: Se diseñó un PCB artesanal de doble capa con capacitores de desacoplo de 100 nF por integrado, entradas `IN` (`NOT`/`OR`) en `J1`/`J2` y conector de salida BCD (`Q0–Q3`) en `J3`.
---

## Componentes principales

- **Conteo y control:** Contador BCD `74LS90` (`U1`) con entrada de reloj combinada mediante compuerta OR `74LS32` (`U3A`) para admitir conteo por pulsador (`SW1`) o señal externa.
- **Visualización:** Decodificador `74LS47` (`U2`) conectado a un display de 7 segmentos `LTS-6960HR` (`AFF1`).
- **Expansión:** Conectores `J1`, `J2` y `J3` (`DIS_OUT`) para interconexión con la PCB controladora principal.
