# language: es
@caja-negra @particiones
Característica: Caja negra - Acceso protegido sin token
  Clase de equivalencia no válida: pedir datos protegidos sin iniciar sesión.

  Escenario: CN-05 Bloquear la lista de donantes sin token
    Cuando se consulta la lista de donantes con ningún token
    Entonces la respuesta tiene el código 401
    Y el mensaje dice "No hay token, autorización denegada."
