//Muestra los datos de Persona sea actor o director

function Persona(props) {
    const nombre = props.nombre;
    const foto = props.foto;
    const children = props.children;
    const tipo = props.tipo;

    return (
        <div className={`persona ${tipo}`}>
            <img className="persona_foto" src={foto} alt={nombre}/>
            <div className="persona_contenido">
                <h4>{nombre}</h4>
                <p>{children}</p>
            </div>
        </div>
    );
}

export default Persona;