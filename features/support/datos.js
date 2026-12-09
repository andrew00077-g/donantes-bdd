// Datos de prueba reutilizables (no son pasos de Cucumber)

// Donante válido, con carnet y correo únicos en cada llamada
let contador = 0;
function donanteValido() {
    contador += 1;
    const sello = (String(Date.now()).slice(-7) + String(contador).padStart(2, '0')).slice(-9);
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

// Fecha AAAA-MM-DD desplazada en días o años respecto de hoy
function fechaISO(d) {
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    const dd = String(d.getDate()).padStart(2, '0');
    return `${d.getFullYear()}-${mm}-${dd}`;
}
function fechaRelativa(dias) {
    const d = new Date();
    d.setDate(d.getDate() + dias);
    return fechaISO(d);
}
function fechaNacimientoParaEdad(anios) {
    const d = new Date();
    d.setFullYear(d.getFullYear() - anios);
    return fechaISO(d);
}

// Punto de colecta válido para mañana, de 09:00 a 13:00
function colectaValida() {
    return {
        nombre: 'Colecta de prueba BDD',
        direccion: 'Plaza 14 de Septiembre, Cochabamba',
        latitud: -17.3935,
        longitud: -66.157,
        fecha: fechaRelativa(1),
        hora_inicio: '09:00',
        hora_fin: '13:00',
        descripcion: 'Creado por las pruebas automatizadas'
    };
}

module.exports = { donanteValido, fechaRelativa, fechaNacimientoParaEdad, colectaValida };
