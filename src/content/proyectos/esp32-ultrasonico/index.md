---
title: ESP32 - Ultrasónico
description: Placa base para ESP32 diseñada para medición de distancia mediante sensor ultrasónico, con borneras de tornillo dedicadas para señales GPIO y alimentación de 5V.
date: 2026-12-13
category: cliente
fabrication: artesanal
status: completado
featured: false
kicad_path: /home/emerson/Documentos/My_KiCad/Proyectos_KiCad/ESP_Ultrasonico/docs
specifications:
  layers: 1
  type: FR-4
  software: KiCad
  microcontroller: ESP32
technologies:
- KiCad
- ESP32
- Sensor Ultrasónico
tags:
- KiCad
- ESP32
- Sensores
- IoT
- Artesanal
kicad:
  render3dAlt: ./kicad/3d-alt.png
  render3d: ./kicad/3d.png
  schematic: ./kicad/esquematico.png
  overlay: ./kicad/overlay.png
  pcbTop: ./kicad/pcb-top.png
  pcbBottom: ./kicad/pcb-bottom.png
realPhotos:
- ./fotos/01-2026-11-06-10-06-38-703.jpg
objective: Proveer una placa de conexión robusta y ordenada para un módulo ESP32 de 30 pines conectado a un sensor ultrasónico y salidas auxiliares mediante borneras de tornillo.
challenges: Evitar falsos contactos de cables Dupont en campo o prototipos instalados de forma fija en una placa de una sola cara.
solutions: Se sustituyeron los pines sueltos por tres borneras de tornillo (`J1`, `J2` y `J3`) ruteadas directamente hacia los GPIOs (`GPIO18`, `GPIO19`, `GPIO25`, `GPIO26`, `GPIO27`) y el riel de 5V/GND del ESP32.
---

## Conexiones de la placa

- **Microcontrolador:** `ESP32` de 30 pines montado directamente en la PCB.
- **Bornera `J1` (2 vías):** Salida/señal `GPIO25` y referencia `GND`.
- **Bornera `J2` (3 vías):** Señales `GPIO26`, `GPIO27` y `GND` para interfaz de disparo/eco o periférico.
- **Bornera `J3` (3 vías):** Líneas `GPIO18`, `GPIO19` y alimentación `5V` para alimentar el sensor ultrasónico.
