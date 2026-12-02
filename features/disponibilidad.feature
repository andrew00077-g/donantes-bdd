# language: es
Característica: Disponibilidad del sistema
  Como personal del banco de sangre
  Quiero que el sistema esté en línea
  Para poder atender las emergencias en cualquier momento

  Escenario: El API Gateway responde y está en línea
    Cuando el visitante consulta el estado del sistema
    Entonces la respuesta tiene el código 200
    Y el sistema indica que está "Online"
