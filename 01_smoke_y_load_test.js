import http from 'k6/http';
import { check, sleep } from 'k6';

// 1. CONFIGURACIÓN DE LA CARGA (Smoke Test seguro para empezar)
export const options = {
  vus: 5,           // 5 Usuarios Virtuales simultáneos
  duration: '15s',  // Durante 15 segundos continuos
};

// 2. ESCENARIO QUE EJECUTARÁ CADA USUARIO VIRTUAL
export default function () {
  // Petición HTTP GET al endpoint de productos
  const res = http.get('https://automationexercise.com/api/productsList');

  // Validaciones funcionales básicas (no detienen la prueba, se cuentan en las métricas)
  check(res, {
    'Status es 200 OK': (r) => r.status === 200,
    'Tiempo de respuesta < 800ms': (r) => r.timings.duration < 800,
    'Respuesta contiene lista de products': (r) => r.body.includes('products'),
  });

  // Pausa de 1 segundo para simular el tiempo real de lectura de un usuario (think time)
  sleep(1);
}