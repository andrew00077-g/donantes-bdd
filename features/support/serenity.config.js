// =====================================================================
// CONFIGURACIÓN DE SERENITY/JS
// El sistema a probar se define SOLO por sus URL (BASE_URL para la API y
// FRONTEND_URL para el panel web), así este proyecto no depende del código
// del sistema y se puede apuntar a cualquier entorno.
// =====================================================================
require('dotenv').config({ quiet: true });
const { configure, Cast, engage } = require('@serenity-js/core');
const { CallAnApi } = require('@serenity-js/rest');
const { BrowseTheWebWithPlaywright } = require('@serenity-js/playwright');
const { Photographer, TakePhotosOfInteractions } = require('@serenity-js/web');
const { setDefaultTimeout, Before, AfterAll } = require('@cucumber/cucumber');
const { chromium } = require('playwright');

const BASE_URL = process.env.BASE_URL || 'http://localhost:3000';
const FRONTEND_URL = process.env.FRONTEND_URL || 'http://localhost:5173';

setDefaultTimeout(60000);

configure({
  actors: Cast.where(actor => actor.whoCan(CallAnApi.at(BASE_URL))),
  crew: [
    ['@serenity-js/serenity-bdd', { specDirectory: 'features' }],
    ['@serenity-js/core:ArtifactArchiver', { outputDirectory: 'target/site/serenity' }],
    // Toma una captura de pantalla después de cada interacción en el navegador
    Photographer.whoWill(TakePhotosOfInteractions)
  ]
});

// El navegador solo se abre para los escenarios del panel web (@web).
// Usa el Google Chrome instalado en la computadora (no descarga otro navegador).
let navegador;

Before({ tags: '@web' }, async function () {
  if (!navegador) {
    navegador = await chromium.launch({ channel: 'chrome', headless: process.env.HEADLESS !== 'false' });
  }
  engage(Cast.where(actor => actor.whoCan(
    CallAnApi.at(BASE_URL),
    BrowseTheWebWithPlaywright.using(navegador, {
      baseURL: FRONTEND_URL,
      viewport: { width: 1366, height: 768 },
      defaultNavigationTimeout: 30000
    })
  )));
});

AfterAll(async function () {
  if (navegador) await navegador.close();
});
