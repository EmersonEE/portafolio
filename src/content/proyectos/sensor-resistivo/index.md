---
title: Sensor Resistivo de Nivel
description: Módulo acondicionador de 5 canales para sensor resistivo de nivel de agua, con inversores Schmitt Trigger 74LS14 y driver Darlington ULN2803A para activar relés e indicadores.
date: 2026-12-13
category: cliente
fabrication: artesanal
status: completado
featured: false
kicad_path: /home/emerson/Documentos/My_KiCad/Proyectos_KiCad/ULN2803R/docs
specifications:
  layers: 1
  type: FR-4
  software: KiCad
  microcontroller: 74LS14 + ULN2803A
technologies:
- KiCad
- 74LS14
- ULN2803A
- Schmitt Trigger
tags:
- KiCad
- Sensores
- ULN2803
- TTL
- Artesanal
kicad:
  render3dAlt: ./kicad/3d-alt.png
  render3d: ./kicad/3d.png
  schematic: ./kicad/esquematico.png
  overlay: ./kicad/overlay.png
  pcbTop: ./kicad/pcb-top.png
  pcbBottom: ./kicad/pcb-bottom.png
realPhotos:
- ./fotos/01-2026-07-26-11-34-27-824.jpg
- ./fotos/02-2026-07-26-11-34-31-534.jpg
- ./fotos/03-2026-07-26-11-36-51-057.jpg
- ./fotos/04-2026-07-26-15-27-16-101.jpg
- ./fotos/05-2026-07-26-15-27-26-516.jpg
- ./fotos/06-2026-07-26-16-43-35-142.jpg
- ./fotos/07-2026-07-26-16-43-39-175.jpg
objective: Detectar niveles de líquido mediante sondas resistivas entregando una señal digital limpia y con capacidad de corriente para accionar relés o etapas de carga.
challenges: Las sondas sumergidas generan niveles de voltaje analógicos ruidosos e intermedios que pueden provocar conmutaciones erráticas o falsos disparos.
solutions: Se utilizó un circuito integrado `74LS14` con entradas Schmitt Trigger para dotar de histéresis a cada uno de los 5 canales antes de excitar el arreglo Darlington `ULN2803A`.
---

## Arquitectura del circuito

- **Entrada de sondas:** Conector de 5 canales `J1` (`IN`) hacia cinco inversores `74LS14` (`U2`) para conformación digital limpia.
- **Etapa de potencia:** Arreglo de transistores Darlington `ULN2803A` (`U1`) con salidas hacia el conector `J2` (`OUT`).
- **Expansión auxiliar:** Conectores `J3` (`CARGADOR`) y `J4` (`RELES`) vinculados al riel de alimentación `VCC`/`GND`.
