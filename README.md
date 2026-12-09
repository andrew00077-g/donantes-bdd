# donantes-bdd

Pruebas E2E con BDD del **Sistema de Gestión de Donantes de Sangre**, en un proyecto **separado** del sistema.
No importa nada del código del backend: prueba el sistema desde afuera, llamando a su API por la URL `BASE_URL`.
Para probar otro entorno (otra laptop, un servidor) solo se cambia esa URL.

- **Cucumber** con escenarios en Gherkin en español (`features/`)
- **Serenity/JS** (patrón Screenplay + `@serenity-js/rest`) y reporte **Serenity BDD**
- **Jenkins** con `Jenkinsfile`

## Escenarios (15 pruebas de caja negra)

| Archivo | Técnica | Casos |
|---|---|---|
| `cn_panel_web.feature` (en Chrome, con capturas) | Particiones y valores límite | CN-W01 a CN-W06: login válido, contraseña incorrecta, usuario inexistente, colecta sin mapa, horario 09:00-09:00 y 09:00-09:01 |
| `cn_registro.feature` | Valores límite | CN-01 a CN-04: edad 17, 18, 60 y 61 años |
| `cn_registro.feature` | Tabla de decisión | TD-R1 a TD-R4: correo (válido/inválido) × edad (válida/inválida) |
| `cn_login.feature` | Particiones | CN-05: lista de donantes sin token |

## Pruebas de caja negra

En `features/caja_negra` están las pruebas de caja negra (particiones de equivalencia, valores límite y tabla de decisión) sobre la API y sobre el **panel web** (`cn_panel_web.feature`, etiqueta `@web`). Las del panel web se ejecutan en el Google Chrome instalado y guardan **una captura de pantalla por paso** en el reporte Serenity. Necesitan el panel web encendido en `FRONTEND_URL` (por defecto `http://localhost:5173`).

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
