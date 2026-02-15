# ⚡ M8AX - Prime Bench (Stress Test & Math Suite) ⚡

![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![HarmonyOS](https://img.shields.io/badge/HarmonyOS-000000?style=for-the-badge&logo=huawei&logoColor=white)
![Status](https://img.shields.io/badge/Status-Estable-green?style=for-the-badge)
![Device](https://img.shields.io/badge/Device-Wearable-blue?style=for-the-badge)

---

Este repositorio contiene el código fuente de **M8AX PrimeBench**, una herramienta avanzada de análisis matemático y benchmarking diseñada específicamente para **wearables**. La aplicación pone a prueba la capacidad de procesamiento del dispositivo calculando números primos hasta límites masivos (por defecto 2,000,000) mientras realiza análisis estadísticos complejos en tiempo real.

Desarrollado en **JavaScript (LiteOS/HarmonyOS)**, utiliza un sistema de procesamiento por bloques (chunking) para evitar el bloqueo de la interfaz y permitir una monitorización fluida del progreso.

---

## 🛠️ Capacidades del Motor Matemático

- **Cálculo de Primos:** Motor optimizado que utiliza el método de división por tentativa con saltos de 30 para maximizar la eficiencia energética.
- **Detección de Primos Gemelos:** Identifica pares de primos con una diferencia de 2 ($p, p+2$).
- **Filtro de Capicúas (Palindromic Primes):** Algoritmo matemático (`isPalinMath`) para detectar números que se leen igual del derecho que del revés sin usar conversión de strings (ultra rápido).
- **Análisis de Distribución:** Calcula el porcentaje de aparición de primos según su último dígito ([1, 2, 3, 5, 7, 9]) para verificar la densidad numérica.
- **Benchmark Real:** Mide el rendimiento del dispositivo en **Primos por Segundo (P/s)** y tiempo total de ejecución.

---

## ◼️ Especificaciones Técnicas

- **Procesamiento Asíncrono:** Uso de `setTimeout` y `chunkSize: 25000` para procesar millones de datos sin congelar el reloj.
- **Cálculo de ETA:** Algoritmo de predicción de tiempo restante basado en la velocidad de procesado actual.
- **Control de Brillo:** Integración con `system.brightness` para forzar la pantalla encendida (`setKeepScreenOn`) durante el análisis.
- **Hardware Integration:** Soporte total para la **corona rotatoria** (Crown Rotation) para navegar por los resultados extensos.
- **Roman Engine:** Sistema de conversión de año actual a **Números Romanos** integrado.

---

## ◼️ Instrucciones de Uso

- **Select Test:** Elige el límite de cálculo (hasta 2 millones o más).
- **Progress:** Visualiza en tiempo real el %, el tiempo restante (ETA) y los últimos primos encontrados.
- **Resultados:** Al finalizar, se muestra el historial completo de los últimos 90 primos y las estadísticas de distribución.
- **Navegación:** Usa la corona para hacer scroll por la lista de distribución y primos.
- **Salida:** Desliza a la derecha (Swipe right) para abortar el proceso y cerrar la app.

---

# 🇺🇸 English Version

# ⚡ M8AX - PrimeBench (Stress Test & Math Suite) ⚡

**M8AX PrimeBench** is a high-performance mathematical analysis and benchmarking tool tailored for **wearables**. It pushes the device's CPU to its limits by calculating prime numbers up to 2,000,000 and beyond, providing a real-time stress test of the hardware.

---

## 🛠️ Key Features

- **Prime Engine:** Highly optimized trial division algorithm with a 30-step wheel for maximum speed.
- **Twin Prime Detection:** Automatically counts and identifies twin prime pairs.
- **Palindromic Primes:** Mathematical palindrome detection (`isPalinMath`) optimized for low-memory environments.
- **Statistical Distribution:** Analyzes prime density based on the last digit ([1, 2, 3, 5, 7, 9]).
- **Performance Metrics:** Reports total elapsed time and **Primes per Second (P/s)**.

---

## ◼️ Technical Highlights

- **Non-Blocking UI:** Implements a chunking strategy (25,000 units/cycle) to keep the interface responsive.
- **ETA Prediction:** Dynamic calculation of remaining time during heavy workloads.
- **Screen Management:** Forces the screen to stay on during benchmarks using `system.brightness`.
- **Hardware Crown Support:** Smooth scrolling through results via the physical rotating crown.
- **Roman Numerals:** Includes a custom year-to-Roman numeral converter.

---

## ◼️ Controls

- **Start Analysis:** Triggers the prime-finding algorithm.
- **Crown Scroll:** Navigate through the detailed results and prime history.

- **Quick Exit:** Swipe right to stop the benchmark and terminate the application.
