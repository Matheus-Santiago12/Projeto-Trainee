import './Box.css'

interface Pokemon
{
    id:   string,
    img:  string,
    nome: string,
    tipo: string
}

export function Box(Poke:Pokemon){

    return(
        <>
            <div>
                <img src={Poke.img} alt='Pokémon'></img>
            </div>
            
            <div>
                <div>{Poke.id}</div>
                <ul>
                    <li>{Poke.nome}</li>
                    <li>{Poke.tipo}</li>
                </ul>
                <button onClick={() => {}} className=''> <img src="" alt="star" /> </button>
            </div>
        </>
    );
}