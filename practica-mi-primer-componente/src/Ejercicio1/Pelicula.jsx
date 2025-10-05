//Contiene la película y todos sus subcomponentes
import Elenco from "./Elenco";

function Pelicula(props) {
    const titulo = props.titulo;
    const cartelera = props.cartelera;
    const children = props.children;
    const elenco = props.elenco;

    return (
        <div className="pelicula">
            <h1 className="pelicula_titulo">{titulo}</h1>

            <div className="pelicula_info">
                <div className="pelicula_cartelera">
                    <img src={cartelera} alt={`Cartel de ${titulo}`} />
                </div>
                <div className="pelicula_resumen">
                    <h2>Resumen</h2>
                    {children}
                </div>
            </div>
            <Elenco>{elenco}</Elenco>
        </div>
    );

}
export default Pelicula;