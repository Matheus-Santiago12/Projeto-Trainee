import './favoritos.css'
import { Header } from './Header/header'
import { Footer } from './Footer/Footer'
import { Box } from './Box'
import { useEffect, useState } from 'react'
import '@fontsource/poppins'; 
import '@fontsource/poppins/700.css';
import { NavLink } from 'react-router'
import starfull from './Star 1(1).png'

interface Pokemon
{
    id:   number,
    img:  string,
    nome: string,
    tipo: string
}

interface UsuarioToken
{
    id: string,
    name: string,
    email: string
}

function getUsuarioToken(): UsuarioToken | null {
    const token = localStorage.getItem("token")
    if (!token) return null
    try {
        const base64 = token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/")
        const bytes = Uint8Array.from(atob(base64), (c) => c.charCodeAt(0))
        return JSON.parse(new TextDecoder().decode(bytes))
    } catch {
        return null
    }
}

export default function Favoritos(){
    const [Quantidade,setQuantidade]= useState(10)
    const [fav,setfav] = useState<Pokemon[]>([])
    const [usuario,setUsuario] = useState("Usuario")

    async function buscadetalhada(id: string): Promise<Pokemon> {
        const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`)
        if (!res.ok) throw new Error('Pokémon não encontrado')
        const d = await res.json()
        return {
            id: d.id,
            nome: d.name,
            img: d.sprites.front_default,
            tipo: d.types.map((t: { type: { name: string } }) => t.type.name).join(', '),
        }
    }

    async function loadfav(){
        const user = getUsuarioToken()
        if (!user) return
        setUsuario(user.name)
        try{
            const res = await fetch(`/api/favorites/${user.id}`,{method: 'GET'})
            if (res.ok) {
                const ids: string[] = await res.json()
                const detalhado = await Promise.all(ids.map((id) => buscadetalhada(id)))
                setfav(detalhado)
            }
        }
        catch(error){
            console.log(error)
        }
    }

    async function remover(pid:number) {
        const token = localStorage.getItem("token")
        if (!token) return
        try{
            const r = await fetch('/api/user/favorite', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify({ id: String(pid) }),
            })
            if (r.ok) {
                setfav((p) => p.filter((item) => item.id !== pid))
            }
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
                <h2 className='font-[poppins] text-[26px] w-'>Olá {usuario}</h2>
                <h1 className='font-[poppins] font-bold text-[36px] '> Favoritos</h1>
            </div>

            <div className='w-full max-w-7xl grid grid-cols-5 gap-4 p-8 '>
                            {fav.slice(0,Quantidade).map((item:Pokemon)=>(
            
                                <Box key={item.id} id={item.id} img={item.img} nome={item.nome} tipo={item.tipo} star={starfull} onfavoritar={()=>remover(item.id)} />
                            ))}
                        </div>
                        <button  onClick={()=>{setQuantidade((q)=>q+10)}} className='bg-red-700 h-12 w-59.25 font-[poppins] text-2xl  rounded-2xl text-white'>Mostrar Mais</button>
            <Footer/>
        </div>
        </>
    )
}


