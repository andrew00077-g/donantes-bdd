# language: es
@caja-negra
Característica: Caja negra - Solicitudes de donación por reposición
  Pruebas de caja negra sobre POST /api/reposiciones.
  Regla RN13: una solicitud requiere de 1 a 20 unidades (número entero).
  Las solicitudes que el sistema acepta se cancelan al final de cada prueba.

  Antecedentes:
    Dado que el personal ha iniciado sesión

  @valores-limite
  Esquema del escenario: Valores límite de las unidades requeridas
    Cuando registra una solicitud de reposición de "<unidades>" unidades
    Entonces la respuesta tiene el código <codigo>
    Y el mensaje menciona "<mensaje>"
    Y si la solicitud se creó, se cancela

    Ejemplos:
      | id     | unidades | codigo | mensaje                                                        |
      | CN-30  | 0        | 400    | Las unidades a reponer deben ser un número entero entre 1 y 20. |
      | CN-31  | 1        | 201    | Solicitud de reposición registrada con éxito.                  |
      | CN-32  | 20       | 201    | Solicitud de reposición registrada con éxito.                  |
      | CN-33  | 21       | 400    | Las unidades a reponer deben ser un número entero entre 1 y 20. |

  @particiones
  Esquema del escenario: Particiones de equivalencia de las unidades y el grupo del paciente
    Cuando registra una solicitud de reposición con <campo> igual a "<valor>"
    Entonces la respuesta tiene el código 400
    Y el mensaje menciona "<mensaje>"

    Ejemplos:
      | id     | campo                | valor | mensaje                                                        |
      | CN-34  | unidades_requeridas  | 2.5   | Las unidades a reponer deben ser un número entero entre 1 y 20. |
      | CN-35  | unidades_requeridas  | diez  | Las unidades a reponer deben ser un número entero entre 1 y 20. |
      | CN-36  | tipo_sangre_paciente | C+    | El grupo sanguíneo del paciente no es válido.                  |
      | CN-37  | responsable_telefono | 12ab  | El teléfono del responsable no es válido.                      |
