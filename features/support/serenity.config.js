// =====================================================================
// CONFIGURACIÓN DE SERENITY/JS
// El sistema a probar se define SOLO por su URL (BASE_URL), así este
// proyecto no depende del código del backend y se puede apuntar a
// cualquier entorno (local, otra laptop, servidor de pruebas).
// =====================================================================
require('dotenv').config();
const { configure, Cast } = require('@serenity-js/core');
const { CallAnApi } = require('@serenity-js/rest');
const { setDefaultTimeout } = require('@cucumber/cucumber');

const BASE_URL = process.env.BASE_URL || 'http://localhost:3000';

setDefaultTimeout(20000);

configure({
  actors: Cast.where(actor => actor.whoCan(CallAnApi.at(BASE_URL))),
  crew: [
    ['@serenity-js/serenity-bdd', { specDirectory: 'features' }],
    ['@serenity-js/core:ArtifactArchiver', { outputDirectory: 'target/site/serenity' }]
  ]
});
