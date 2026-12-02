# language: es
Característica: Registro de donantes desde la app móvil
  Como donante voluntario
  Quiero crear mi cuenta desde la app
  Para recibir alertas cuando se necesite mi tipo de sangre

  Escenario: Registro exitoso con datos válidos
    Cuando un donante se registra desde la app con datos válidos
    Entonces la respuesta tiene el código 201
    Y el mensaje menciona "Acércate al Banco de Sangre"

  Esquema del escenario: Rechazar un registro con datos no válidos
    Cuando un donante se registra desde la app con <campo> igual a "<valor>"
    Entonces la respuesta tiene el código 400
    Y el mensaje dice "<mensaje>"

    Ejemplos:
      | campo            | valor       | mensaje                                             |
      | fecha_nacimiento | 2015-05-10  | Solo pueden registrarse personas de 18 a 60 años.   |
      | tipo_sangre      | Z+          | El grupo sanguíneo no es válido.                    |
      | email            | correo-malo | El correo electrónico no es válido.                 |
