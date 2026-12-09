# language: es
@caja-negra
Característica: Caja negra - Registro de donantes desde la app
  Pruebas de caja negra sobre POST /api/app/registro.
  Solo se miran las entradas y la respuesta del sistema, sin ver el código.
  Regla RN01: pueden registrarse personas de 18 a 60 años con un correo válido.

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

  @tabla-decision
  Esquema del escenario: Tabla de decisión del registro (correo y edad)
    Cuando un donante se registra con correo <correo> y <edad> años
    Entonces la respuesta tiene el código <codigo>
    Y el mensaje menciona "<mensaje>"

    Ejemplos:
      | id     | correo   | edad | codigo | mensaje                                           |
      | TD-R1  | válido   | 30   | 201    | Acércate al Banco de Sangre                       |
      | TD-R2  | válido   | 15   | 400    | Solo pueden registrarse personas de 18 a 60 años. |
      | TD-R3  | inválido | 30   | 400    | El correo electrónico no es válido.               |
      | TD-R4  | inválido | 15   | 400    | El correo electrónico no es válido.               |
