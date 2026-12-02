// Pasos comunes a todas las características: validan la respuesta de la API.
const { Then } = require('@cucumber/cucumber');
const { actorInTheSpotlight } = require('@serenity-js/core');
const { LastResponse } = require('@serenity-js/rest');
const { Ensure, equals, includes } = require('@serenity-js/assertions');

Then('la respuesta tiene el código {int}', async function (codigo) {
    await actorInTheSpotlight().attemptsTo(
        Ensure.that(LastResponse.status(), equals(codigo))
    );
});

Then('el mensaje dice {string}', async function (mensaje) {
    await actorInTheSpotlight().attemptsTo(
        Ensure.that(LastResponse.body().msg, equals(mensaje))
    );
});

Then('el mensaje menciona {string}', async function (texto) {
    await actorInTheSpotlight().attemptsTo(
        Ensure.that(LastResponse.body().msg, includes(texto))
    );
});
