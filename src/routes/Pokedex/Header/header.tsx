import './header.css'
import Pokelogo from './Texto Pokedex.png'
import  Pokeball  from './Pokebola.png'
export function Header(){
    return(
        <>
        <header className='min-w-screen h-24.25 p-8 bg-red-700 flex items-center justify-between '>
            <img src={Pokelogo} alt="Pokedex text" className=' gap-4 w-54.5 h-17.25' />
            <img src={Pokeball} alt="Pokeball" className=' h-20 w-20' />
        </header>
        </>
    )
}