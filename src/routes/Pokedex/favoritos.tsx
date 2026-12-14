import './favoritos.css'
import { Header } from './Header/header'
import { Footer } from './Footer/Footer'
import { Box } from './Box'
import { useEffect, useState } from 'react'
import '@fontsource/poppins'; 
import '@fontsource/poppins/700.css';
import { NavLink } from 'react-router'
import starempty from './Star 1.png'
import starfull from './Star 1(1).png'

interface Pokemon
{
    id:   number,
    img:  string,
    nome: string,
    tipo: string
}


export default function Favoritos(){
    const [Quantidade,setQuantidade]= useState(10)
    const [fav,setfav] = useState<Pokemon[]>([])
    const [star,setstar]= useState(starfull)

    async function loadfav(){
        const url = ''
        const options = {method: 'GET'}
        try{
            const res = await fetch(url,options)
            const data =  await res.json()
            setfav(data)
        }
        catch(error){
            console.log(error)
        }
    }
    //id do pokemon e do user dados pela url
    async function remover(pid:number,iduser:number) {
        const url = ''
        const options = 
        {
            method: 'DELETE', 
        }
        try{
            const r = await fetch(url,options)
            console.log(r.ok)
        }
        catch(error){
            console.log(error);
            
        }
    }

    useEffect(()=>{loadfav()},[])
    return(
        <>
        <div className='flex flex-col justify-between items-center w-screen min-h-screen gap-5'>
            <Header/> 
                
            <div className=' flex flex-col align  w-full  gap-4 items-start justify-center'>
                <button className='bg-red-700 text-[16px] w-24 font-[poppins] h-11.25 text-white rounded-3xl'><NavLink to="/pokedex">Voltar</NavLink></button>
                <h2 className='font-[poppins] text-[26px] w-'>Olá Usuario</h2>
                <h1 className='font-[poppins] font-bold text-[36px] '> Favoritos</h1>
            </div>

            <div className='w-full max-w-7xl grid grid-cols-5 gap-4 p-8 '>
                            {fav.slice(0,Quantidade).map((item:Pokemon)=>(
            
                                <Box key={item.id} id={item.id} img={item.img} nome={item.nome} tipo={item.tipo} star={starfull} onfavoritar={()=>remover} />
                            ))}
                        </div>
                        <button  onClick={()=>{setQuantidade((q)=>q+10)}} className='bg-red-700 h-12 w-59.25 font-[poppins] text-2xl  rounded-2xl text-white'>Mostrar Mais</button>
            <Footer/>
        </div>
        </>
    )
}


