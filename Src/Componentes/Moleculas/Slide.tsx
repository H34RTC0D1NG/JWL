interface Slide_prop {

    Enlace : string;
    Titulo : string;
    Descripcion : string;
    Position? : string;

}

function Slide({ Enlace, Titulo, Descripcion, Position } : Slide_prop) {
    return (

        <div className = {`Item ${Position}`} style = {{ backgroundImage : `url(${Enlace})` }}>
            <div className = 'Content'>
                <div className = 'Name'> {Titulo} </div>
                <div className = 'Desc'> {Descripcion} </div>
            </div>
        </div>

    )
} export default Slide 