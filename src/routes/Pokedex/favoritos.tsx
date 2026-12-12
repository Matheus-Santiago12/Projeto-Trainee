import './favoritos.css'
import { Header } from './Header/header'
import { Footer } from './Footer/Footer'
import { Box } from './Box'
import { useState } from 'react'
import '@fontsource/poppins'; 
import '@fontsource/poppins/700.css';

import { NavLink } from 'react-router'
interface Pokemon
{
    id:   string,
    img:  string,
    nome: string,
    tipo: string
}


export default function Favoritos(){
    const [fav,setfav]  = useState<Pokemon[]>([])

    function remover(novo:Pokemon){
        fav.filter(item=>item !== novo)
    }
    return(
        <>
        <div className='flex flex-col justify-between items-center w-screen h-screen'>
            <Header/> 
                
            <div className=' flex flex-col justify-self-start items-  w-screen  gap-4 items-center justify-center'>
                <button className='bg-red-700 text-[16px] w-[96px] font-[poppins] h-[45px] text-white rounded-3xl'><NavLink to="/pokedex">Voltar</NavLink></button>
                <h2 className='font-[poppins] text-[26px] w-'>Olá Usuario</h2>
                <h1 className='font-[poppins] font-bold text-[36px] '> Favoritos</h1>
            </div>

            <div className='w-314 h-14.75 grid grid-cols-5 grid-rows-2 '>
                {fav.map((item:Pokemon,index:number)=>(
                    <Box key={index} Poke={item}/>
                ))}
            </div>
            <button className='bg-red-700 h-12 w-59.25 font-[poppins] text-2xl  rounded-2xl text-white'>Mostrar Mais</button>
            <Footer/>
        </div>
        </>
    )
}


