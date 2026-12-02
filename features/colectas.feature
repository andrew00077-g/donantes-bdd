# language: es
Característica: Colectas móviles
  Como personal del banco de sangre
  Quiero publicar los puntos de colecta móvil
  Para que los donantes sepan dónde y cuándo pueden donar

  Antecedentes:
    Dado que el personal ha iniciado sesión

  Escenario: Publicar un punto de colecta válido
    Cuando publica un punto de colecta para mañana de "09:00" a "13:00"
    Entonces la respuesta tiene el código 201
    Y el punto de colecta queda registrado
    Y al final cancela el punto de colecta de prueba

  Escenario: Rechazar un punto de colecta con fecha pasada
    Cuando publica un punto de colecta para ayer de "09:00" a "13:00"
    Entonces la respuesta tiene el código 400
    Y el mensaje dice "La fecha de la colecta no puede ser anterior a hoy."
