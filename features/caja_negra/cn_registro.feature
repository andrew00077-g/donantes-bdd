# language: es
@caja-negra
Característica: Caja negra - Registro de donantes desde la app
  Pruebas de caja negra sobre POST /api/app/registro.
  Solo se miran las entradas y la respuesta del sistema, sin ver el código.
  Regla: pueden registrarse personas de 18 a 60 años, con contraseña de
  al menos 6 caracteres, correo válido y un grupo sanguíneo existente.

  @valores-limite
  Esquema del escenario: Valores límite de la edad del donante
    Cuando un donante de <edad> años se registra desde la app
    Entonces la respuesta tiene el código <codigo>
    Y el mensaje menciona "<mensaje>"

    Ejemplos:
      | id     | edad | codigo | mensaje                                           |
      | CN-01  | 17   | 400    | Solo pueden registrarse personas de 18 a 60 años. |
      | CN-02  | 18   | 201    | Acércate al Banco de Sangre                       |
      | CN-03  | 60   | 201    | Acércate al Banco de Sangre                       |
      | CN-04  | 61   | 400    | Solo pueden registrarse personas de 18 a 60 años. |

  @valores-limite
  Esquema del escenario: Valores límite de la longitud de la contraseña
    Cuando un donante se registra desde la app con una contraseña de <largo> caracteres
    Entonces la respuesta tiene el código <codigo>
    Y el mensaje menciona "<mensaje>"

    Ejemplos:
      | id     | largo | codigo | mensaje                                          |
      | CN-05  | 5     | 400    | La contraseña debe tener al menos 6 caracteres.  |
      | CN-06  | 6     | 201    | Acércate al Banco de Sangre                      |

  @particiones
  Esquema del escenario: Particiones de equivalencia de los datos del registro
    Cuando un donante se registra desde la app con <campo> igual a "<valor>"
    Entonces la respuesta tiene el código 400
    Y el mensaje dice "<mensaje>"

    Ejemplos:
      | id     | campo       | valor         | mensaje                                   |
      | CN-07  | email       | correo.sin.arroba | El correo electrónico no es válido.   |
      | CN-08  | tipo_sangre | AB            | El grupo sanguíneo no es válido.          |
      | CN-09  | genero      | X             | El género no es válido.                   |
      | CN-10  | ci          | 1234          | El carnet de identidad no es válido.      |
      | CN-11  | telefono    | 12345         | El teléfono no es válido.                 |
      | CN-12  | nombres     |               | Todos los campos son obligatorios.        |

  @tabla-decision
  Esquema del escenario: Tabla de decisión del registro (correo, grupo sanguíneo y edad)
    Cuando un donante se registra con correo <correo>, grupo <grupo> y <edad> años
    Entonces la respuesta tiene el código <codigo>
    Y el mensaje menciona "<mensaje>"

    Ejemplos:
      | id     | correo   | grupo    | edad | codigo | mensaje                                           |
      | TD-R1  | válido   | válido   | 30   | 201    | Acércate al Banco de Sangre                       |
      | TD-R2  | válido   | válido   | 15   | 400    | Solo pueden registrarse personas de 18 a 60 años. |
      | TD-R3  | válido   | inválido | 30   | 400    | El grupo sanguíneo no es válido.                  |
      | TD-R4  | válido   | inválido | 15   | 400    | El grupo sanguíneo no es válido.                  |
      | TD-R5  | inválido | válido   | 30   | 400    | El correo electrónico no es válido.               |
      | TD-R6  | inválido | válido   | 15   | 400    | El correo electrónico no es válido.               |
      | TD-R7  | inválido | inválido | 30   | 400    | El correo electrónico no es válido.               |
      | TD-R8  | inválido | inválido | 15   | 400    | El correo electrónico no es válido.               |
