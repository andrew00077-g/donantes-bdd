// Disponibilidad e inicio de sesión
const { Given, When, Then } = require('@cucumber/cucumber');
const { actorCalled, actorInTheSpotlight } = require('@serenity-js/core');
const { Send, GetRequest, PostRequest, LastResponse } = require('@serenity-js/rest');
const { Ensure, equals, isPresent } = require('@serenity-js/assertions');

// Credenciales del personal de prueba: se leen del archivo .env (local)
// o de las variables de entorno de Jenkins; nunca se escriben en el código.
const credenciales = () => ({
    email: process.env.BDD_EMAIL || process.env.BDD_CRED_USR,
    password: process.env.BDD_PASSWORD || process.env.BDD_CRED_PSW
});

async function iniciarSesion(world, datos) {
    const personal = actorCalled('Personal del banco');
    await personal.attemptsTo(
        Send.a(PostRequest.to('/api/auth/login').with(datos))
    );
    world.token = await personal.answer(LastResponse.body().token);
}

When('el visitante consulta el estado del sistema', async function () {
    await actorCalled('Visitante').attemptsTo(
        Send.a(GetRequest.to('/'))
    );
});

Then('el sistema indica que está {string}', async function (estado) {
    await actorInTheSpotlight().attemptsTo(
        Ensure.that(LastResponse.body().estado, equals(estado))
    );
});

When('el personal inicia sesión con sus credenciales', async function () {
    await iniciarSesion(this, credenciales());
});

Given('que el personal ha iniciado sesión', async function () {
    await iniciarSesion(this, credenciales());
    await actorInTheSpotlight().attemptsTo(
        Ensure.that(LastResponse.status(), equals(200))
    );
});

When('el personal inicia sesión con la contraseña {string}', async function (clave) {
    await iniciarSesion(this, { email: credenciales().email, password: clave });
});

When('alguien intenta iniciar sesión sin correo ni contraseña', async function () {
    await iniciarSesion(this, { email: '', password: '' });
});

Then('recibe un token de acceso', async function () {
    await actorInTheSpotlight().attemptsTo(
        Ensure.that(LastResponse.body().token, isPresent())
    );
});

When('un visitante consulta la lista de donantes sin iniciar sesión', async function () {
    await actorCalled('Visitante').attemptsTo(
        Send.a(GetRequest.to('/api/donantes'))
    );
});
