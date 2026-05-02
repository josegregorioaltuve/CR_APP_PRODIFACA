/**
 * =====================================================================
 * CR_PRODIFACA_APP - EL SUBMARINO DE NOTIFICACIONES (Service Worker)
 * VERSIÓN: 3.1 | FECHA: 04 DE ABRIL DE 2026
 * DESCRIPCIÓN: Controlador de mensajes en segundo plano.
 * CORRECCIÓN CLAVE: Detonación automática INMEDIATA en segundo plano.
 * =====================================================================
 */

importScripts('https://www.gstatic.com/firebasejs/11.0.1/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/11.0.1/firebase-messaging-compat.js');

// Configuración técnica oficial del proyecto: cr-prodifaca-app-v1
firebase.initializeApp({
    apiKey: "AIzaSyCMI7FI7bwcs7jazKx6vJU4MIuVDh5t63E",
    authDomain: "cr-prodifaca-app-v1.firebaseapp.com",
    projectId: "cr-prodifaca-app-v1",
    storageBucket: "cr-prodifaca-app-v1.firebasestorage.app",
    messagingSenderId: "856195717285",
    appId: "1:856195717285:web:a1a426249ffa3ff2c8d54c"
});

const messaging = firebase.messaging();

/**
 * RECEPCIÓN EN SEGUNDO PLANO
 * Cuando Android corta el internet de Chrome, este misil entra por Google Play Services.
 */
messaging.onBackgroundMessage((payload) => {
    console.log('[Submarino] Misil recibido en la profundidad:', payload);
    
    // ============================================================================
    // ¡LA NUEVA CLAVE DEL ÉXITO PARA ANDROID! 
    // Mostramos una Notificación Nativa del Sistema Operativo.
    // Esto fuerza a Android a despertar, vibrar y hacer sonar el teléfono
    // incluso si la aplicación web está totalmente dormida.
    // ============================================================================
    self.registration.showNotification("🚨 ¡TU PEDIDO ESTÁ LISTO! 🚨", {
        body: "Por favor acércate al mostrador a retirar tu pedido.",
        icon: "logo.jpg",
        vibrate: [500, 250, 500, 250, 500, 250, 500], // Vibración fuerte estilo alarma
        requireInteraction: true // La notificación se queda en pantalla hasta que la toquen
    });

    // También intentamos avisarle a la pestaña por si acaso sigue viva
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clientList) => {
        for (let client of clientList) {
            client.postMessage({ tipo: 'ALERTA_EXTREMA' });
        }
    });
});

/**
 * GESTIÓN DE CLIC EN NOTIFICACIÓN
 */
self.addEventListener('notificationclick', (event) => {
    console.log('[Submarino] El usuario tocó la alerta. Emergiendo...');
    event.notification.close(); 
    
    event.waitUntil(
        clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clientList) => {
            for (let client of clientList) {
                if (client.url.includes('pantalla_usuario.html') && 'focus' in client) {
                    client.postMessage({ tipo: 'ALERTA_EXTREMA' });
                    return client.focus();
                }
            }
            if (clients.openWindow) {
                return clients.openWindow('./pantalla_usuario.html');
            }
        })
    );
});

self.addEventListener('install', () => { self.skipWaiting(); });
self.addEventListener('activate', (event) => { event.waitUntil(clients.claim()); });