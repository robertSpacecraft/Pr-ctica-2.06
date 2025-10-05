//Recibe las personas relacionadas con la película

function Elenco({children}){
    return(
        <div className="elenco">
            <h2>Elenco</h2>
            {children}            
        </div>
    );
}

export default Elenco;