// Caja negra: inicio de sesión y token de acceso
const { When, Then } = require('@cucumber/cucumber');
const { actorCalled, actorInTheSpotlight } = require('@serenity-js/core');
const { Send, PostRequest, GetRequest, LastResponse } = require('@serenity-js/rest');
const { Ensure, equals, isPresent } = require('@serenity-js/assertions');

const correoPersonal = () => process.env.BDD_EMAIL || process.env.BDD_CRED_USR;
const clavePersonal = () => process.env.BDD_PASSWORD || process.env.BDD_CRED_PSW;

const CORREOS = {
    'el correo del personal': correoPersonal,
    'un correo inexistente': () => 'no.existe.bdd@prueba.com',
    'un correo vacío': () => ''
};
const CLAVES = {
    'la clave correcta': clavePersonal,
    'una clave incorrecta': () => 'clave-incorrecta',
    'una clave vacía': () => ''
};

When(/^se intenta iniciar sesión con (el correo del personal|un correo inexistente|un correo vacío) y (la clave correcta|una clave incorrecta|una clave vacía)$/,
    async function (correo, clave) {
        await actorCalled('Personal del banco').attemptsTo(
            Send.a(PostRequest.to('/api/auth/login').with({ email: CORREOS[correo](), password: CLAVES[clave]() }))
        );
    });

Then('el resultado del inicio de sesión es {string}', async function (resultado) {
    await actorInTheSpotlight().attemptsTo(
        resultado === 'token'
            ? Ensure.that(LastResponse.body().token, isPresent())
            : Ensure.that(LastResponse.body().msg, equals(resultado))
    );
});

When(/^se consulta la lista de donantes con (un token válido|un token alterado|ningún token)$/, async function (tipo) {
    const personal = actorCalled('Personal del banco');
    let cabeceras = {};
    if (tipo !== 'ningún token') {
        await personal.attemptsTo(
            Send.a(PostRequest.to('/api/auth/login').with({ email: correoPersonal(), password: clavePersonal() }))
        );
        const token = await personal.answer(LastResponse.body().token);
        cabeceras = { Authorization: `Bearer ${tipo === 'un token alterado' ? token.slice(0, -4) + 'abcd' : token}` };
    }
    await personal.attemptsTo(
        Send.a(GetRequest.to('/api/donantes').using({ headers: cabeceras }))
    );
});
