# language: es
@caja-negra @particiones
Característica: Caja negra - Inicio de sesión y acceso protegido
  Pruebas de caja negra sobre POST /api/auth/login y una ruta protegida.
  Cada fila es una clase de equivalencia distinta de la entrada.

  Esquema del escenario: Particiones de equivalencia del inicio de sesión
    Cuando se intenta iniciar sesión con <correo> y <clave>
    Entonces la respuesta tiene el código <codigo>
    Y el resultado del inicio de sesión es "<resultado>"

    Ejemplos:
      | id     | correo              | clave                | codigo | resultado                         |
      | CN-13  | el correo del personal | la clave correcta | 200    | token                             |
      | CN-14  | el correo del personal | una clave incorrecta | 400 | Contraseña incorrecta.            |
      | CN-15  | un correo inexistente  | la clave correcta | 400    | El usuario no existe.             |
      | CN-16  | un correo vacío        | una clave vacía   | 400    | Por favor, llena todos los campos. |

  Esquema del escenario: Particiones de equivalencia del token de acceso
    Cuando se consulta la lista de donantes con <token>
    Entonces la respuesta tiene el código <codigo>

    Ejemplos:
      | id     | token             | codigo |
      | CN-17  | un token válido   | 200    |
      | CN-18  | un token alterado | 401    |
      | CN-19  | ningún token      | 401    |
