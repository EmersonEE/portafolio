---
title: Chapa Electrónica ESP32
description: Sistema de control de acceso para gimnasio basado en ESP32 con fuente DC-DC MP1584 integrada y doble salida a relé de 10A para accionar una cerradura solenoide.
date: 2026-12-13
category: cliente
fabrication: artesanal
status: completado
featured: false
kicad_path: /home/emerson/Documentos/My_KiCad/Proyectos_KiCad/Chapa_Electronica/docs
specifications:
  layers: 1
  type: FR-4
  software: KiCad
  microcontroller: ESP32
technologies:
- KiCad
- ESP32
- MP1584
- Relés
- Control de Acceso
tags:
- KiCad
- ESP32
- Solenoide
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
- ./fotos/01-2026-09-15-19-05-58-704.jpg
- ./fotos/02-2026-09-15-19-06-03-472.jpg
- ./fotos/03-2026-09-19-08-50-41-680.jpg
objective: Desarrollar una placa de control confiable para accionar la chapa eléctrica (solenoide) de acceso en un gimnasio, con botón local de apertura y entrada de sensor de estado.
challenges: Alimentar de forma estable el ESP32 desde la misma fuente de 12V utilizada por el solenoide, evitando caídas o reinicios por los picos inductivos de la carga y los relés.
solutions: Se integró un módulo reductor DC-DC `MP1584` protegido con diodo `1N4007` y capacitor electrolítico hacia la línea de 5V, junto con dos relés SPDT de 10A comandados por transistores `2N3904` y diodos flyback.
---

## Arquitectura del circuito

- **Controlador:** `ESP32` de 30 pines encargado de la lógica de apertura y lectura de entradas.
- **Alimentación:** Conector `Jack DC` de 12V con etapa reductora `MP1584` a 5V y LED indicador de encendido.
- **Entradas:** Bornera de botón manual (`IN_P1` con resistencia pull-up de 10 kΩ a 3.3V) y entrada auxiliar `SENSOR_M`.
- **Salidas de potencia:** Dos relés SPDT de 5V / 10A (`K1`, `K2`) en borneras de 3 terminales con driver `2N3904` y protección `1N4007`.
