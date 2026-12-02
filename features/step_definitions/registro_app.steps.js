// Registro de donantes desde la app móvil
const { When } = require('@cucumber/cucumber');
const { actorCalled } = require('@serenity-js/core');
const { Send, PostRequest } = require('@serenity-js/rest');

// Datos válidos únicos en cada ejecución (carnet y correo no se repiten)
function donanteValido() {
    const sello = String(Date.now()).slice(-9);
    return {
        nombres: 'Prueba',
        apellidos: 'Automatizada BDD',
        ci: sello,
        fecha_nacimiento: '1995-06-15',
        genero: 'M',
        tipo_sangre: 'O+',
        telefono: '70000000',
        email: `bdd${sello}@prueba.com`,
        password: 'prueba123',
        peso_kg: 70
    };
}

When('un donante se registra desde la app con datos válidos', async function () {
    await actorCalled('Donante').attemptsTo(
        Send.a(PostRequest.to('/api/app/registro').with(donanteValido()))
    );
});

When('un donante se registra desde la app con {word} igual a {string}', async function (campo, valor) {
    const datos = { ...donanteValido(), [campo]: valor };
    await actorCalled('Donante').attemptsTo(
        Send.a(PostRequest.to('/api/app/registro').with(datos))
    );
});
