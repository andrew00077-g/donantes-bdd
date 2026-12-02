# donantes-bdd

Pruebas E2E con BDD del **Sistema de Gestión de Donantes de Sangre**, en un proyecto **separado** del sistema.
No importa nada del código del backend: prueba el sistema desde afuera, llamando a su API por la URL `BASE_URL`.
Para probar otro entorno (otra laptop, un servidor) solo se cambia esa URL.

- **Cucumber** con escenarios en Gherkin en español (`features/`)
- **Serenity/JS** (patrón Screenplay + `@serenity-js/rest`) y reporte **Serenity BDD**
- **Jenkins** con `Jenkinsfile`

## Escenarios

| Característica | Escenarios |
|---|---|
| Disponibilidad del sistema | El API Gateway responde y está en línea |
| Inicio de sesión del personal | Credenciales válidas · contraseña incorrecta · campos vacíos · acceso sin token |
| Registro desde la app | Registro válido · 3 datos no válidos (edad, grupo sanguíneo, correo) |
| Colectas móviles | Publicar colecta válida (y cancelarla al final) · rechazar fecha pasada |

## Cómo ejecutar

1. Encender el sistema (backend + MySQL) en `http://localhost:3000`.
2. Copiar `.env.example` como `.env` y poner el correo y la contraseña de un usuario del personal.
3. Ejecutar:

```
npm run preparar
npm run serenity
```

`npm run serenity` corre las pruebas, genera el reporte en `target/site/serenity/index.html` y lo abre en el navegador.

## Jenkins

Pipeline desde SCM con este repositorio. Necesita una credencial **Username with password** con el ID `donantes-bdd-usuario`
(usuario del personal para las pruebas) y el sistema encendido. El reporte se publica como **Serenity Report**.

> El registro válido crea una cuenta de donante de prueba (pendiente de validación) en cada ejecución.
