# language: es
@caja-negra @web
Característica: Caja negra - Panel web del banco de sangre
  Pruebas de caja negra a través de la interfaz del panel web, en el navegador.
  Cada paso guarda una captura de pantalla como evidencia en el reporte.

  @particiones
  Escenario: CN-W01 Iniciar sesión con credenciales válidas
    Dado que el personal abre el panel web
    Cuando inicia sesión con sus credenciales
    Entonces el panel lo lleva al dashboard

  @particiones
  Escenario: CN-W02 Rechazar el inicio de sesión con una contraseña incorrecta
    Dado que el personal abre el panel web
    Cuando inicia sesión con la contraseña "clave-incorrecta"
    Entonces el panel muestra el mensaje "Contraseña incorrecta."

  @particiones
  Escenario: CN-W03 Rechazar el inicio de sesión de un usuario inexistente
    Dado que el personal abre el panel web
    Cuando inicia sesión con el correo "no.existe.bdd@prueba.com"
    Entonces el panel muestra el mensaje "El usuario no existe."

  @particiones
  Escenario: CN-W04 Rechazar una colecta sin ubicación marcada en el mapa
    Dado que el personal inició sesión en el panel web
    Y abre el módulo de colectas móviles
    Cuando llena la colecta para mañana de "09:00" a "13:00" sin marcar el mapa
    Entonces el panel muestra el mensaje "Haz clic en el mapa para marcar dónde estará el camión de colecta."

  @valores-limite
  Escenario: CN-W05 Rechazar una colecta cuya hora de fin es igual a la de inicio
    Dado que el personal inició sesión en el panel web
    Y abre el módulo de colectas móviles
    Cuando publica una colecta para mañana de "09:00" a "09:00" marcando el mapa
    Entonces el panel muestra el mensaje "La hora de fin debe ser posterior a la hora de inicio."

  @valores-limite
  Escenario: CN-W06 Publicar una colecta que termina un minuto después de empezar
    Dado que el personal inició sesión en el panel web
    Y abre el módulo de colectas móviles
    Cuando publica una colecta para mañana de "09:00" a "09:01" marcando el mapa
    Entonces el panel muestra el mensaje "Punto de colecta publicado."
    Y al final se cancela la colecta creada desde el panel
