/*
 * seguridad.js — Se carga lo primero, en el <head>.
 *
 * Protección contra que la app se abra dentro de otra web (iframe, «clickjacking»).
 * GitHub Pages no deja enviar la cabecera frame-ancestors y la CSP en <meta> no la admite,
 * así que se hace aquí: si la página está dentro de un marco, se oculta (css/estilos.css,
 * regla html[data-enmarcada]), app.js no arranca y se intenta abrir la app a pantalla completa.
 */
(function () {
  'use strict';
  var enMarco;
  try { enMarco = window.top !== window.self; } catch (e) { enMarco = true; }
  if (!enMarco) return;
  document.documentElement.setAttribute('data-enmarcada', '');
  document.documentElement.style.setProperty('display', 'none', 'important');
  try { window.top.location.replace(window.self.location.href); } catch (e) { /* el marco no lo permite: se queda oculta */ }
})();
