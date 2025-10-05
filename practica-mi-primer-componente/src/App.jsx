import './App.css'
import Persona from './Ejercicio1/Persona';
import Pelicula from './Ejercicio1/Pelicula';

function App() {


  return (
    <>
      <Pelicula
        titulo="Matrix"
        cartelera="https://upload.wikimedia.org/wikipedia/en/thumb/d/db/The_Matrix.png/250px-The_Matrix.png"
      elenco={
        <>
                <Persona
          nombre="Keanu Reeves"
          foto="https://m.media-amazon.com/images/M/MV5BNDEzOTdhNDUtY2EyMy00YTNmLWE5MjItZmRjMmQzYTRlMGRkXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg"
          tipo="actor">

          Actor músico y cantante conocido por sus papeles en películas de acción, su amable imagen pública y su filantropía.
        </Persona>
        <Persona
          nombre="Hermanas Wachowski"
          foto="https://blob.lacaderadeeva.com/images/2024/03/27/hermanas-wachowski-la-cadera-de-eva1-focus-0-0.47-1260-1050.jpg"
          tipo="director">
          Son dos directoras de cine, guionistas y productoras estadounidenses, creadoras de la saga Matrix. Ambas son mujeres transgénero.
        </Persona>
        </>
      }>
        <p>Thomas Anderson es un brillante programador de una respetable compañía de software. Pero fuera del trabajo es Neo, un hacker que un día recibe una misteriosa visita.
          FILMAFFINITY
        </p>
      </Pelicula>
      <Pelicula
        titulo="Terminator 2: El juicio final"
        cartelera="https://www.posterscine.com/media/catalog/product/cache/1c91d037a1f0ef180108abb0973795cc/p/o/poster_terminator_2.png"
      elenco={
        <>
                <Persona nombre="Arnold Alois Schwarzenegger"
          foto="https://upload.wikimedia.org/wikipedia/commons/a/af/Arnold_Schwarzenegger_by_Gage_Skidmore_4.jpg"
          tipo="actor">
          Actor, empresario, político y exfísicoculturista profesional austriaco y estadounidense
        </Persona>
        <Persona nombre="James Cameron"
          foto="https://cdn.britannica.com/84/160284-050-695B1DE3/James-Cameron-2012.jpg"
          tipo="actor">
          Director, guionista, productor de cine, editor de cine, filántropo y explorador marino canadiense
        </Persona>
        </>
      }>
        <p>Sarah Connor, la madre soltera del rebelde John Connor, está ingresada en un psiquiátrico. Algunos años antes, un viajero del tiempo le había revelado que su hijo sería el salvador de la humanidad en un futuro -año 2029- dominado por las máquinas. Se convirtió entonces en una especie de guerrera y educó a su hijo John en tácticas de supervivencia. Esta es la razón por la que está recluida en un manicomio. Cuando un nuevo androide mejorado, un T-1000, llega del futuro para asesinar a John, un viejo modelo T-800 será enviado para protegerle.
          FILMAFFINITY</p>
      </Pelicula>
      <Pelicula
        titulo="Parque Jurásico"
        cartelera="https://m.media-amazon.com/images/M/MV5BMjM2MDgxMDg0Nl5BMl5BanBnXkFtZTgwNTM2OTM5NDE@._V1_FMjpg_UX1000_.jpg"
      elenco={
        <>
                <Persona
          nombre="Sam Neil"
          foto="https://m.media-amazon.com/images/M/MV5BMjUyMTU0MzA0MF5BMl5BanBnXkFtZTgwNTA4MTQ4NjM@._V1_.jpg"
          tipo="actor">
          Actor neozelandés. Su carrera ha incluido papeles protagónicos tanto en dramas como en superproducciones. Considerado un "galán internacional", es reconocido como uno de los actores más versátiles de su generación.
        </Persona>
        <Persona
          nombre="Steven Spielberg"
          foto="https://m.media-amazon.com/images/M/MV5BMTY1NjAzNzE1MV5BMl5BanBnXkFtZTYwNTk0ODc0._V1_FMjpg_UX1000_.jpg"
          tipo="director">
          Director, guionista y productor de cine estadounidense. Se le considera uno de los pioneros de la era del Nuevo Hollywood y es también uno de los directores más reconocidos y populares de la industria cinematográfica mundial.
        </Persona>
        </>
      }>
        <p>El multimillonario John Hammond consigue hacer realidad su sueño de clonar dinosaurios del Jurásico y crear con ellos un parque temático en una isla remota. Antes de abrirlo al público, invita a una pareja de eminentes científicos y a un matemático para que comprueben la viabilidad del proyecto. Pero las medidas de seguridad del parque no prevén el instinto de supervivencia de la madre naturaleza ni la codicia humana.
          FILMAFFINITY</p>
      </Pelicula>
    </>
  );
}

export default App
