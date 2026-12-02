# language: es
Característica: Inicio de sesión del personal
  Como personal del banco de sangre
  Quiero iniciar sesión con mi correo y contraseña
  Para acceder solo a lo que me corresponde

  Escenario: Iniciar sesión con credenciales válidas
    Cuando el personal inicia sesión con sus credenciales
    Entonces la respuesta tiene el código 200
    Y recibe un token de acceso

  Escenario: Rechazar una contraseña incorrecta
    Cuando el personal inicia sesión con la contraseña "clave-incorrecta"
    Entonces la respuesta tiene el código 400
    Y el mensaje dice "Contraseña incorrecta."

  Escenario: Rechazar el inicio de sesión con campos vacíos
    Cuando alguien intenta iniciar sesión sin correo ni contraseña
    Entonces la respuesta tiene el código 400
    Y el mensaje dice "Por favor, llena todos los campos."

  Escenario: Bloquear la lista de donantes sin token
    Cuando un visitante consulta la lista de donantes sin iniciar sesión
    Entonces la respuesta tiene el código 401
