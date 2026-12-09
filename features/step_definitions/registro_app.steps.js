// Registro de donantes desde la app móvil
const { When } = require('@cucumber/cucumber');
const { actorCalled } = require('@serenity-js/core');
const { Send, PostRequest } = require('@serenity-js/rest');
const { donanteValido, fechaNacimientoParaEdad } = require('../support/datos');

const registrar = (datos) => actorCalled('Donante').attemptsTo(
    Send.a(PostRequest.to('/api/app/registro').with(datos))
);

When('un donante se registra desde la app con datos válidos', async function () {
    await registrar(donanteValido());
});

When('un donante se registra desde la app con {word} igual a {string}', async function (campo, valor) {
    await registrar({ ...donanteValido(), [campo]: valor });
});

// ----- Caja negra -----

When('un donante de {int} años se registra desde la app', async function (edad) {
    await registrar({ ...donanteValido(), fecha_nacimiento: fechaNacimientoParaEdad(edad) });
});

When('un donante se registra desde la app con una contraseña de {int} caracteres', async function (largo) {
    await registrar({ ...donanteValido(), password: 'a'.repeat(largo) });
});

When(/^un donante se registra con correo (válido|inválido), grupo (válido|inválido) y (\d+) años$/,
    async function (correo, grupo, edad) {
        const base = donanteValido();
        await registrar({
            ...base,
            email: correo === 'válido' ? base.email : 'correo-malo',
            tipo_sangre: grupo === 'válido' ? 'O+' : 'Z+',
            fecha_nacimiento: fechaNacimientoParaEdad(Number(edad))
        });
    });

When(/^un donante se registra con correo (válido|inválido) y (\d+) años$/, async function (correo, edad) {
    const base = donanteValido();
    await registrar({
        ...base,
        email: correo === 'válido' ? base.email : 'correo-malo',
        fecha_nacimiento: fechaNacimientoParaEdad(Number(edad))
    });
});
