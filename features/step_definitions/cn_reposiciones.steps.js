// Caja negra: solicitudes de donación por reposición (requiere sesión del personal)
const { When, Then } = require('@cucumber/cucumber');
const { actorCalled } = require('@serenity-js/core');
const { Send, PostRequest, PatchRequest, LastResponse } = require('@serenity-js/rest');
const { Ensure, equals } = require('@serenity-js/assertions');

const conToken = (world) => ({ headers: { Authorization: `Bearer ${world.token}` } });

function solicitudValida() {
    return {
        paciente_nombre: 'Paciente de prueba BDD',
        hospital: 'Hospital Viedma',
        tipo_sangre_paciente: 'O+',
        unidades_requeridas: 2,
        responsable_nombre: 'Familiar de prueba',
        responsable_telefono: '70000000',
        observaciones: 'Creado por las pruebas automatizadas'
    };
}

async function registrar(world, datos) {
    const personal = actorCalled('Personal del banco');
    await personal.attemptsTo(
        Send.a(PostRequest.to('/api/reposiciones').with(datos).using(conToken(world)))
    );
    world.idReposicion = await personal.answer(LastResponse.body().id_reposicion);
}

When('registra una solicitud de reposición de {string} unidades', async function (unidades) {
    await registrar(this, { ...solicitudValida(), unidades_requeridas: unidades });
});

When('registra una solicitud de reposición con {word} igual a {string}', async function (campo, valor) {
    await registrar(this, { ...solicitudValida(), [campo]: valor });
});

// Limpieza: la solicitud de prueba se cancela
Then('si la solicitud se creó, se cancela', async function () {
    if (!this.idReposicion) return;
    await actorCalled('Personal del banco').attemptsTo(
        Send.a(PatchRequest.to(`/api/reposiciones/${this.idReposicion}/estado`)
            .with({ accion: 'CANCELAR' })
            .using(conToken(this))),
        Ensure.that(LastResponse.status(), equals(200))
    );
});
