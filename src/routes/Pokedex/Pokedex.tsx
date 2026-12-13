import './pokedex.css'
import { Header } from './Header/header'
import { Footer } from './Footer/Footer'
import { Box } from './Box'
import { useState } from 'react'
import '@fontsource/poppins'; 
import '@fontsource/poppins/700.css';
import Pikachu from "./Pikachu.png";
import { NavLink } from 'react-router'
interface Pokemon
{
    id:   string,
    img:  string,
    nome: string,
    tipo: string
}


export default function Pokedex(){
    const [Pokemon,setPokemon] = useState("")
    const [Poke,setPoke] =useState<Pokedex[]>([])
    
    //function loadapi(){
    //    const url = 'https://pokeapi.co/api/v2/pokemon/';
     //   const options = {method: 'GET'};

     //
        function pesquisar(Pokemon:string){
            setPoke()
    }
    return(
        <>
        <div className='flex flex-col justify-between items-center w-screen h-screen'>
            <Header/> 
            <div className='flex items-center justify-between w-full px-8 h-12'>

    <div className='flex gap-4 items-center justify-center shrink-0'>
        <img src={Pikachu} alt="pikachu" />
        <h1 className='font-[poppins]'>Usuario</h1>
        <button className='hover:bg-red-700 h-12 w-[137.48px] font-[poppins] rounded-3xl hover:text-amber-50'>
            <NavLink to="/favoritos">Ver Favoritos</NavLink>
        </button>
    </div>

    <form className="flex-1 h-12 flex gap-5" onSubmit={(e) => {
        e.preventDefault()
        loadapi()
    }}>
        <input
            type="text"
            className=" w-[483px] h-12 border-red-700 border rounded-4xl font-[poppins] px-4"
            placeholder='Buscar Pokemon'
            value={Pokemon}
            onChange={(e) => setPokemon(e.target.value)}
        />
        <input
            type='submit'
            className="bg-red-700 w-[137.48px] font-[poppins] text-2xl text-amber-50 h-12 rounded-4xl"
            value="buscar"
        />
    </form>
</div>
            <div className='w-314 h-14.75 grid grid-cols-5 grid-rows-2 '>
                {Poke.map((item:Pokemon,index:number)=>(
                    <Box key={index} Poke={item}/>
                ))}
            </div>
            <button className='bg-red-700 h-12 w-59.25 font-[poppins] text-2xl  rounded-2xl text-white'>Mostrar Mais</button>
            <Footer/>
        </div>
        </>
    )
}


