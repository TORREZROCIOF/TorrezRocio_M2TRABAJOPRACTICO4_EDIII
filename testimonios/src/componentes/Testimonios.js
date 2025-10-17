import React from "react";
import "../hojas-de-estilo/Testimonios.css";
/* Definimos nuestro componente con la función */
function Testimonio() {
  return (
    /* Contenedor principal */
    <div className="contenedor-testimonio">
      <img
        className="imagen-testimonio"
        /* Todo lo que está entre llaves se considera JavaScript.
           Para insertar una imagen podemos usar require o import */
        src={require("../imagenes/testimonio-emma.png")}
        alt="Foto de Emma"
      />

      <div className="contenedor-texto-testimonio">
        <p className="nombre-testimonio">Emma Bostian en Suecia</p>
        <p className="cargo-testimonio">Ingeniera de Software en Spotify</p>
        <p className="texto-testimonio">
          "Siempre he tenido problemas para aprender JavaScript. He tomado
          muchos cursos, pero el curso de freeCodeCamp fue el que se quedó.
          Estudiar JavaScript, así como estructuras de datos y algoritmos en
          freeCodeCamp me dio las habilidades y la confianza que necesitaba para
          conseguir el trabajo de mis sueños como ingeniera de software en
          Spotify."
        </p>
      </div>
    </div>
  );
}

/* Exportamos el componente para poder usarlo en App.js u otro archivo */
export default Testimonio;