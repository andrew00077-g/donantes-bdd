// Caja negra en el navegador: panel web del banco de sangre (con capturas)
const { Given, When, Then } = require('@cucumber/cucumber');
const { actorCalled, actorInTheSpotlight, Interaction } = require('@serenity-js/core');
const { Navigate, PageElement, By, Enter, Click, Page, isVisible } = require('@serenity-js/web');
const { Ensure, includes } = require('@serenity-js/assertions');
const { Send, PostRequest, GetRequest, PatchRequest, LastResponse } = require('@serenity-js/rest');
const { fechaRelativa } = require('../support/datos');

const correoPersonal = () => process.env.BDD_EMAIL || process.env.BDD_CRED_USR;
const clavePersonal = () => process.env.BDD_PASSWORD || process.env.BDD_CRED_PSW;
const personal = () => actorCalled('Personal del banco (web)');

// ----- Elementos de la página -----
const Login = {
    correo: PageElement.located(By.css('input[type="email"]')).describedAs('el campo Correo Electrónico'),
    clave: PageElement.located(By.css('input[placeholder="••••••••"]')).describedAs('el campo Contraseña'),
    ingresar: PageElement.located(By.cssContainingText('button', 'INICIAR SESIÓN')).describedAs('el botón INICIAR SESIÓN'),
};
const Colecta = {
    nombre: PageElement.located(By.css('input[name="nombre"]')).describedAs('el campo Nombre de la colecta'),
    direccion: PageElement.located(By.css('input[name="direccion"]')).describedAs('el campo Dirección'),
    fecha: PageElement.located(By.css('input[name="fecha"]')).describedAs('el campo Fecha'),
    desde: PageElement.located(By.css('input[name="hora_inicio"]')).describedAs('el campo Desde'),
    hasta: PageElement.located(By.css('input[name="hora_fin"]')).describedAs('el campo Hasta'),
    mapa: PageElement.located(By.css('.leaflet-container')).describedAs('el mapa'),
    publicar: PageElement.located(By.cssContainingText('button', 'Publicar punto de colecta')).describedAs('el botón Publicar punto de colecta'),
};
// Clic en una zona libre del mapa (esquina superior izquierda), lejos del
// marcador del banco que está en el centro, para colocar el pin de la colecta
const MarcarUbicacionEnElMapa = () =>
    Interaction.where(`#actor marca la ubicación de la colecta en el mapa`, async actor => {
        const pagina = await actor.answer(Page.current());
        const nativa = await pagina.nativePage();
        await nativa.locator('.leaflet-container').click({ position: { x: 140, y: 120 } });
    });

const mensaje = (texto) => PageElement.located(By.xpath(`//div[contains(normalize-space(text()), "${texto}")]`)).describedAs(`el mensaje "${texto}"`);

const iniciarSesion = (correo, clave) => [
    Navigate.to('/login'),
    Enter.theValue(correo).into(Login.correo),
    Enter.theValue(clave).into(Login.clave),
    Click.on(Login.ingresar),
];

// ----- Inicio de sesión -----
Given('que el personal abre el panel web', async function () {
    await personal().attemptsTo(Navigate.to('/login'));
});

When('inicia sesión con sus credenciales', async function () {
    await personal().attemptsTo(...iniciarSesion(correoPersonal(), clavePersonal()));
});

When('inicia sesión con la contraseña {string}', async function (clave) {
    await personal().attemptsTo(...iniciarSesion(correoPersonal(), clave));
});

When('inicia sesión con el correo {string}', async function (correo) {
    await personal().attemptsTo(...iniciarSesion(correo, clavePersonal()));
});

Then('el panel lo lleva al dashboard', async function () {
    await actorInTheSpotlight().attemptsTo(
        Ensure.eventually(Page.current().url().pathname, includes('/dashboard'))
    );
});

Then('el panel muestra el mensaje {string}', async function (texto) {
    await actorInTheSpotlight().attemptsTo(
        Ensure.eventually(mensaje(texto), isVisible())
    );
});

// ----- Colectas móviles -----
Given('que el personal inició sesión en el panel web', async function () {
    await personal().attemptsTo(
        ...iniciarSesion(correoPersonal(), clavePersonal()),
        Ensure.eventually(Page.current().url().pathname, includes('/dashboard'))
    );
});

Given('abre el módulo de colectas móviles', async function () {
    await personal().attemptsTo(
        Navigate.to('/colectas'),
        Ensure.eventually(Colecta.nombre, isVisible())
    );
});

function llenarColecta(world, inicio, fin) {
    world.nombreColecta = `Colecta panel BDD ${Date.now()}`;
    return [
        Enter.theValue(world.nombreColecta).into(Colecta.nombre),
        Enter.theValue('Plaza 14 de Septiembre, Cochabamba').into(Colecta.direccion),
        Enter.theValue(fechaRelativa(1)).into(Colecta.fecha),
        Enter.theValue(inicio).into(Colecta.desde),
        Enter.theValue(fin).into(Colecta.hasta),
    ];
}

When('llena la colecta para mañana de {string} a {string} sin marcar el mapa', async function (inicio, fin) {
    await personal().attemptsTo(
        ...llenarColecta(this, inicio, fin),
        Click.on(Colecta.publicar)
    );
});

When('publica una colecta para mañana de {string} a {string} marcando el mapa', async function (inicio, fin) {
    await personal().attemptsTo(
        ...llenarColecta(this, inicio, fin),
        MarcarUbicacionEnElMapa(),
        Click.on(Colecta.publicar)
    );
});

// Limpieza por la API: busca la colecta por su nombre único y la cancela
Then('al final se cancela la colecta creada desde el panel', async function () {
    const actor = personal();
    await actor.attemptsTo(
        Send.a(PostRequest.to('/api/auth/login').with({ email: correoPersonal(), password: clavePersonal() }))
    );
    const token = await actor.answer(LastResponse.body().token);
    const auth = { headers: { Authorization: `Bearer ${token}` } };
    await actor.attemptsTo(Send.a(GetRequest.to('/api/colectas').using(auth)));
    const puntos = await actor.answer(LastResponse.body());
    const punto = (Array.isArray(puntos) ? puntos : []).find(p => p.nombre === this.nombreColecta);
    if (punto) {
        await actor.attemptsTo(
            Send.a(PatchRequest.to(`/api/colectas/${punto.id_punto}/estado`).with({ estado: 'CANCELADO' }).using(auth))
        );
    }
});
