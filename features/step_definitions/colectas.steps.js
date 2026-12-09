// Colectas móviles (requiere haber iniciado sesión como personal)
const { When, Then } = require('@cucumber/cucumber');
const { actorCalled, actorInTheSpotlight } = require('@serenity-js/core');
const { Send, PostRequest, PatchRequest, LastResponse } = require('@serenity-js/rest');
const { Ensure, equals, isPresent } = require('@serenity-js/assertions');
const { fechaRelativa, colectaValida } = require('../support/datos');

const conToken = (world) => ({ headers: { Authorization: `Bearer ${world.token}` } });
const DIAS = { ayer: -1, hoy: 0, 'mañana': 1 };

async function publicar(world, punto) {
    const personal = actorCalled('Personal del banco');
    await personal.attemptsTo(
        Send.a(PostRequest.to('/api/colectas').with(punto).using(conToken(world)))
    );
    world.idPunto = await personal.answer(LastResponse.body().id_punto);
}

async function cancelar(world) {
    await actorCalled('Personal del banco').attemptsTo(
        Send.a(PatchRequest.to(`/api/colectas/${world.idPunto}/estado`)
            .with({ estado: 'CANCELADO' })
            .using(conToken(world))),
        Ensure.that(LastResponse.status(), equals(200))
    );
}

When('publica un punto de colecta para {word} de {string} a {string}', async function (dia, inicio, fin) {
    await publicar(this, { ...colectaValida(), fecha: fechaRelativa(DIAS[dia]), hora_inicio: inicio, hora_fin: fin });
});

Then('el punto de colecta queda registrado', async function () {
    await actorInTheSpotlight().attemptsTo(
        Ensure.that(LastResponse.body().id_punto, isPresent())
    );
});

// Limpieza: la colecta de prueba se cancela para que no aparezca en la app
Then('al final cancela el punto de colecta de prueba', async function () {
    await cancelar(this);
});

// ----- Caja negra -----

// Valores especiales: "ayer/hoy/mañana" para la fecha y "N caracteres" para textos
function resolverValor(campo, valor) {
    if (campo === 'fecha' && valor in DIAS) return fechaRelativa(DIAS[valor]);
    const largo = /^(\d+) caracteres$/.exec(valor);
    if (largo) return 'C'.repeat(Number(largo[1]));
    if (campo === 'latitud' || campo === 'longitud') return Number(valor);
    return valor;
}

When('publica un punto de colecta con {word} igual a {string}', async function (campo, valor) {
    await publicar(this, { ...colectaValida(), [campo]: resolverValor(campo, valor) });
});

Then('si la colecta se creó, se cancela', async function () {
    if (this.idPunto) await cancelar(this);
});
