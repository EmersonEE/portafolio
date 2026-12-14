---
title: Chapa Electrónica Arduino UNO
description: Shield multifunción para Arduino UNO con teclado matricial, pantalla OLED I2C y control de servomotor, ampliado con sensor LM35, entrada PIR, buzzer y relé optoacoplado.
date: 2026-12-13
category: cliente
fabrication: artesanal
status: completado
featured: false
kicad_path: /home/emerson/Documentos/My_KiCad/Proyectos_KiCad/Arduino_UNO/docs
specifications:
  layers: 1
  type: FR-4
  software: KiCad
  microcontroller: Arduino UNO
technologies:
- KiCad
- Arduino
- OLED SSD1306
- Optoacoplador PC817
- LM35
tags:
- KiCad
- Arduino
- Servomotor
- Seguridad
- Artesanal
kicad:
  render3dAlt: ./kicad/3d-alt.png
  render3d: ./kicad/3d.png
  schematic: ./kicad/esquematico.png
  overlay: ./kicad/overlay.png
  pcbTop: ./kicad/pcb-top.png
  pcbBottom: ./kicad/pcb-bottom.png
realPhotos:
- ./fotos/01-2026-10-16-12-54-35-806.jpg
- ./fotos/02-2026-10-16-13-39-58-334.jpg
- ./fotos/03-2026-10-16-14-03-16-407.jpg
- ./fotos/04-2026-10-16-14-06-31-139.jpg
- ./fotos/05-2026-10-16-14-09-45-402.jpg
- ./fotos/06-2026-10-16-14-41-10-107.jpg
- ./fotos/07-2026-10-16-14-51-09-990.jpg
- ./fotos/08-2026-10-16-14-55-13-321.jpg
- ./fotos/09-2026-10-16-15-06-10-183.jpg
- ./fotos/10-2026-10-16-15-07-34-303.jpg
- ./fotos/11-2026-10-16-15-09-19-115.jpg
- ./fotos/12-2026-10-16-15-10-05-617.jpg
- ./fotos/13-2026-10-16-15-11-27-517.jpg
objective: Diseñar un shield dedicado para Arduino UNO que valide claves desde un teclado matricial y accione un servomotor de bloqueo, integrando retroalimentación visual/sonora y salidas auxiliares.
challenges: Acomodar todos los periféricos (teclado, OLED, servo, sensores y relé) sobre una placa artesanal de una sola capa manteniendo compatibilidad exacta con los headers de Arduino UNO.
solutions: Se distribuyeron los conectores por zonas funcionales, añadiendo pull-ups I2C de 4.7 kΩ, aislamiento mediante optoacoplador `PC817` para el relé SPDT de 10A y drivers `2N3904` independientes para buzzer y motor.
---

## Arquitectura del circuito

- **Interfaz de acceso:** Header de 8 pines (`J10`) para teclado matricial y puerto dedicado (`J5`) para servomotor con señal PWM en pin `D3`.
- **Visualización y alertas:** Pantalla `OLED SSD1306` 128×64 por bus `I2C` (`A4`/`A5`) y buzzer activo/pasivo controlado por `2N3904` (`D13`).
- **Sensores y potencia:** Sensor analógico de temperatura `LM35` (`A0`), conector para sensor de movimiento `PIR`, salida PWM para motor (`D5`) y relé SPDT de 10A aislado con `PC817` (`D12`).
