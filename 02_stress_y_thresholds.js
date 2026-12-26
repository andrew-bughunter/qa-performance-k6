import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  // 1. STAGES: Simulamos subida gradual, pico sostenido y bajada controlada
  stages: [
    { duration: '10s', target: 5 },   // Ramp-up: sube de 0 a 5 VUs en 10s
    { duration: '15s', target: 15 },  // Carga/Estrés moderado: sube a 15 VUs
    { duration: '10s', target: 0 },   // Ramp-down: baja suavemente a 0 VUs
  ],

  // 2. THRESHOLDS (SLA): Criterios automáticos de Aprobación / Fallo para CI/CD
  thresholds: {
    http_req_failed: ['rate<0.02'],    // Máximo 2% de errores HTTP permitidos
    http_req_duration: ['p(95)<800'],  // El 95% de las peticiones debe responder en menos de 800ms
    checks: ['rate>0.95'],             // Al menos el 95% de los checks debe pasar
  },
};

export default function () {
  const res = http.get('https://automationexercise.com/api/productsList');

  check(res, {
    'Status es 200 OK': (r) => r.status === 200,
    'Tiempo de respuesta < 800ms': (r) => r.timings.duration < 800,
    'Respuesta contiene lista de products': (r) => r.body.includes('products'),
  });

  sleep(1);
}