// Colectas móviles (requiere haber iniciado sesión como personal)
const { When, Then } = require('@cucumber/cucumber');
const { actorCalled, actorInTheSpotlight } = require('@serenity-js/core');
const { Send, PostRequest, PatchRequest, LastResponse } = require('@serenity-js/rest');
const { Ensure, equals, isPresent } = require('@serenity-js/assertions');

function fechaRelativa(dias) {
    const d = new Date();
    d.setDate(d.getDate() + dias);
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    const dd = String(d.getDate()).padStart(2, '0');
    return `${d.getFullYear()}-${mm}-${dd}`;
}

const conToken = (world) => ({ headers: { Authorization: `Bearer ${world.token}` } });

When('publica un punto de colecta para {word} de {string} a {string}', async function (dia, inicio, fin) {
    const dias = { ayer: -1, hoy: 0, mañana: 1 }[dia];
    const punto = {
        nombre: 'Colecta de prueba BDD',
        direccion: 'Plaza 14 de Septiembre, Cochabamba',
        latitud: -17.3935,
        longitud: -66.157,
        fecha: fechaRelativa(dias),
        hora_inicio: inicio,
        hora_fin: fin,
        descripcion: 'Creado por las pruebas automatizadas'
    };
    const personal = actorCalled('Personal del banco');
    await personal.attemptsTo(
        Send.a(PostRequest.to('/api/colectas').with(punto).using(conToken(this)))
    );
    this.idPunto = await personal.answer(LastResponse.body().id_punto);
});

Then('el punto de colecta queda registrado', async function () {
    await actorInTheSpotlight().attemptsTo(
        Ensure.that(LastResponse.body().id_punto, isPresent())
    );
});

// Limpieza: la colecta de prueba se cancela para que no aparezca en la app
Then('al final cancela el punto de colecta de prueba', async function () {
    await actorCalled('Personal del banco').attemptsTo(
        Send.a(PatchRequest.to(`/api/colectas/${this.idPunto}/estado`)
            .with({ estado: 'CANCELADO' })
            .using(conToken(this))),
        Ensure.that(LastResponse.status(), equals(200))
    );
});
