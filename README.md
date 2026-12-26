# Pruebas de Rendimiento con k6 y CI/CD (GitHub Actions)

[![Pruebas de Rendimiento k6 (CI)](https://github.com/andrew-bughunter/qa-performance-k6/actions/workflows/k6-ci.yml/badge.svg)](https://github.com/andrew-bughunter/qa-performance-k6/actions/workflows/k6-ci.yml)

Suite de pruebas de rendimiento (Smoke, Load y Stress Testing) desarrollada con **Grafana k6** sobre la API pública de [Automation Exercise](https://automationexercise.com/api/productsList), integrada en un pipeline de **CI/CD con GitHub Actions**.

## Tecnologías utilizadas
* **k6 v2.4.0** (JavaScript)
* **GitHub Actions** (Integración Continua)
* **Git / GitHub**

## Estructura del proyecto
* `01_smoke_y_load_test.js`: Smoke/Load test básico con 5 usuarios virtuales (VUs) durante 15 segundos.
* `02_stress_y_thresholds.js`: Prueba con rampas de carga (`stages` de 0 → 5 → 15 → 0 VUs) y umbrales automáticos de SLA (`thresholds`).
* `.github/workflows/k6-ci.yml`: Pipeline de GitHub Actions que ejecuta ambos scripts en cada `push`, `pull_request` o de forma manual (`workflow_dispatch`).

## Resultados obtenidos (Ejecución local)

| Métrica | `01_smoke_y_load_test.js` (5 VUs) | `02_stress_y_thresholds.js` (hasta 15 VUs) |
| :--- | :--- | :--- |
| **Peticiones totales** | 50 (`3.18 req/s`) | 164 (`4.64 req/s`) |
| **Tasa de error HTTP** | `0.00%` (0/50) | `0.00%` (0/164) |
| **Duración promedio (`avg`)** | `491.07 ms` | `541.43 ms` |
| **Percentil 90 (`p(90)`)** | `640.37 ms` | `799.28 ms` |
| **Percentil 95 (`p(95)`)** | `1.01 s` | `940.68 ms` |
| **Checks aprobados** | `96.66%` (145/150) | `96.54%` (475/492) |

### Hallazgo clave (Quality Gate en CI/CD)
Se mantuvo intencionalmente el umbral **`http_req_duration: ['p(95)<800']`** en `02_stress_y_thresholds.js`. Aunque la API mantiene `0.00%` de errores HTTP y un promedio aceptable (~541 ms), el percentil 95 supera los 800 ms, lo que provoca que **k6 falle el pipeline de GitHub Actions de forma controlada**. Esto demuestra cómo un threshold de rendimiento actúa como barrera automática antes de un despliegue a producción.

## Cómo ejecutar localmente
```bash
# 1. Clonar el repositorio
git clone [https://github.com/andrew-bughunter/qa-performance-k6.git](https://github.com/andrew-bughunter/qa-performance-k6.git)
cd qa-performance-k6

# 2. Ejecutar el Smoke Test
k6 run 01_smoke_y_load_test.js

# 3. Ejecutar el Stress Test con Thresholds
k6 run 02_stress_y_thresholds.js