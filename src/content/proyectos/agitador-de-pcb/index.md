---
title: Agitador de PCB
description: Controlador automático de inversión de giro para agitador de PCBs basado en STM32 Blue Pill, con dos relés Finder, pantalla OLED I2C y conectividad Bluetooth HC-06.
date: 2026-12-13
category: cliente
fabrication: artesanal
status: completado
featured: false
kicad_path: /home/emerson/Documentos/My_KiCad/Proyectos_KiCad/Agitador_PCB_STM32/docs
specifications:
  layers: 1
  type: FR-4
  software: KiCad
  microcontroller: STM32
technologies:
- KiCad
- STM32
- Bluetooth HC-06
- OLED SSD1306
- I2C
- Relés
tags:
- KiCad
- STM32
- Bluetooth
- Automatización
- Artesanal
kicad:
  render3dAlt: ./kicad/3d-alt.png
  render3d: ./kicad/3d.png
  schematic: ./kicad/esquematico.png
  overlay: ./kicad/overlay.png
  pcbTop: ./kicad/pcb-top.png
  pcbBottom: ./kicad/pcb-bottom.png
realPhotos:
- ./fotos/01-2026-08-26-16-01-25-898.jpg
- ./fotos/02-2026-08-26-16-01-31-410.jpg
- ./fotos/03-2026-08-26-17-06-32-836.jpg
objective: Automatizar el movimiento bidireccional de un agitador para atacado químico de PCBs, permitiendo ajustar parámetros desde un potenciómetro local o vía Bluetooth y visualizar el estado en una pantalla OLED.
challenges: Integrar en una placa de una sola cara la etapa lógica de 3.3V (STM32 Blue Pill y OLED SSD1306) junto con dos relés de 5V y sus transistores de disparo sin introducir ruido en el bus I2C ni en la lectura analógica.
solutions: Se incorporó un regulador AMS1117-3.3 con filtrado dedicado, diodos flyback 1N4007 en ambos relés Finder 36.11 y una etapa driver complementaria con transistores 2N3904 y 2N3906 con LEDs indicadores de giro.
---

## Arquitectura del circuito

- **Control principal:** Módulo `STM32 Blue Pill` alimentado a 3.3V mediante regulador lineal `AMS1117-3.3` desde una entrada de 5V.
- **Interfaz de usuario:** Pantalla `OLED SSD1306` 128×64 por bus `I2C` (pull-ups de 4.7 kΩ), LED RGB indicador, pulsadores de inicio/parada (`IN_start`, `IN_stop`) y potenciómetro `RV1` de 100 kΩ conectado al ADC.
- **Conectividad:** Módulo `HC-06` conectado a `UART1` (`PA9`/`PA10`) para control remoto inalámbrico.
- **Etapa de potencia:** Dos relés `Finder 36.11` en configuración de inversión de giro accionados mediante `2N3904`/`2N3906` y protegidos con diodos `1N4007`.
