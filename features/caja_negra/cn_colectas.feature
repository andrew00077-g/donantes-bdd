# language: es
@caja-negra
Característica: Caja negra - Publicación de colectas móviles
  Pruebas de caja negra sobre POST /api/colectas.
  Las colectas que el sistema acepta se cancelan al final de cada prueba.

  Antecedentes:
    Dado que el personal ha iniciado sesión

  @valores-limite
  Esquema del escenario: Valores límite de la fecha, el horario, el nombre y la ubicación
    Cuando publica un punto de colecta con <campo> igual a "<valor>"
    Entonces la respuesta tiene el código <codigo>
    Y el mensaje menciona "<mensaje>"
    Y si la colecta se creó, se cancela

    Ejemplos:
      | id     | campo    | valor            | codigo | mensaje                                                 |
      | CN-20  | fecha    | ayer             | 400    | La fecha de la colecta no puede ser anterior a hoy.     |
      | CN-21  | fecha    | hoy              | 201    | Punto de colecta publicado                              |
      | CN-22  | hora_fin | 09:00            | 400    | La hora de fin debe ser posterior a la hora de inicio.  |
      | CN-23  | hora_fin | 09:01            | 201    | Punto de colecta publicado                              |
      | CN-24  | nombre   | 120 caracteres   | 201    | Punto de colecta publicado                              |
      | CN-25  | nombre   | 121 caracteres   | 400    | El nombre no puede superar 120 caracteres.              |
      | CN-26  | latitud  | 90               | 201    | Punto de colecta publicado                              |
      | CN-27  | latitud  | 90.0001          | 400    | Marca la ubicación del punto en el mapa.                |

  @particiones
  Esquema del escenario: Particiones de equivalencia del formato de hora
    Cuando publica un punto de colecta con <campo> igual a "<valor>"
    Entonces la respuesta tiene el código 400
    Y el mensaje menciona "<mensaje>"

    Ejemplos:
      | id     | campo       | valor  | mensaje                                         |
      | CN-28  | hora_inicio | 9am    | El horario no es válido (usa el formato HH:MM). |
      | CN-29  | hora_inicio | 25:00  | El horario no es válido (usa el formato HH:MM). |
