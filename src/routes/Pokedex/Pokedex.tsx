import './pokedex.css'
import { Header } from './Header/header'
import { Footer } from './Footer/Footer'
import { Box } from './Box'
import { useState } from 'react'
import '@fontsource/poppins'; 
import '@fontsource/poppins/700.css';

interface Pokedex{

}

export default function Pokedex(){
    const [Pokemon,setPokemon] = useState("")
    const [Poke,setPoke] =useState<Pokedex[]>([]) 
    
    function loadapi(){
        let url=`https://pokeapi.co/api/v2/pokemon/`
        fetch(url)
        .then((result)=> result.json())
        .then(data=>{
        setPoke(data.Search || [] )
        })
    }
    return(
        <>
        <body>
            <Header/> 
            <div>
                <div>
                    <img src="" alt="" />
                    <h1></h1>
                </div>

                <form className="w-310.75 h-12 flex gap-5 " onSubmit={(e)=>{
        e.preventDefault()
        //if(!Nome){
        //return
        //}
        loadapi()}}> 
                    <input type="text" className="w-120.75 h-12 border-red-700 border rounded-4xl font-[poppins]   " placeholder='Buscar Pokemon' value={Pokemon} onChange={(e)=> setPokemon(e.target.value)} />
                    <input type='submit' className="bg-red-700 w-[147,48px] font-bold font-[poppins] text-2xl text-amber-50 h-12 rounded-4xl" value={"Buscar"}/>
                </form>
            </div>
            <button className='bg-red-700 font-poppins text-2xl font-bold'>Mostrar Mais</button>
            <Footer/>
        </body>
        </>
    )
}


