import './pokedex.css'
import { Header } from './Header/header'
import { Footer } from './Footer/Footer'
import { Box } from './Box'
import { useEffect, useState } from 'react'
import '@fontsource/poppins'; 
import '@fontsource/poppins/700.css';
import Pikachu from "./Pikachu.png";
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

interface itemUrl
{
    name: string,
    url:  string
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

export default function Pokedex(){
    const [Pokemon,setPokemon] = useState("")
    const [termo,settermo] = useState("")
    const [Quantidade,setQuantidade]= useState(10)
    const [Poke,setPoke] =useState<Pokemon[]>([])
    const [Fav,setFav] = useState<string[]>([])
    const [usuario,setUsuario] = useState("Usuario")

    async function buscadetalhada(url: string): Promise<Pokemon> {
        const res = await fetch(url)
        if (!res.ok) throw new Error('Pokémon não encontrado')
        const d = await res.json()
        return {
            id: d.id,
            nome: d.name,
            img: d.sprites.front_default,
            tipo: d.types.map((t: { type: { name: string } }) => t.type.name).join(', '),
        }
    }


    async function loadapi() {

        const url = 'https://pokeapi.co/api/v2/pokemon?limit=2000';
        const options = {method: 'GET'};

        try {
            const response = await fetch(url, options);
            const data = await response.json();
            const lista = data.results
            
                const filtrados =(lista.filter((p:itemUrl) => p.name.includes(termo.toLowerCase())))
                const detalhado = await Promise.all(filtrados.slice(0,Quantidade).map((item:itemUrl)=> buscadetalhada(item.url)))
                setPoke(detalhado)

        } catch (error) {
            console.error(error);
        }
    }

    async function loadfav() {
        const user = getUsuarioToken()
        if (!user) return
        setUsuario(user.name)
        try {
            const response = await fetch(`/api/favorites/${user.id}`, {
                method: 'GET',
            })
            if (response.ok) {
                const data: string[] = await response.json()
                setFav(data)
            }
        } catch (error) {
            console.error(error)
        }
    }

    async function favControler(item:Pokemon) {
        const token = localStorage.getItem("token")
        if (!token) return
        const idStr = String(item.id)
        try {
            const response = await fetch('/api/user/favorite', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify({ id: idStr }),
            })
            if (response.ok) {
                const virouFavorito: boolean = await response.json()
                if (virouFavorito) {
                    setFav((p) => (p.includes(idStr) ? p : [...p, idStr]))
                } else {
                    setFav((p) => p.filter((i) => i !== idStr))
                }
            }
        } catch (error) {
            console.error(error)
        }
    }

    useEffect(()=>{loadfav()},[])
    useEffect(()=>{loadapi()},[termo,Quantidade])
    return(
        <>
        <div className='flex flex-col justify-between items-center w-screen min-h-screen gap-5'>
            <Header/> 
            <div className='flex items-center justify-between w-full px-8 h-12'>

    <div className='flex gap-4 items-center justify-center '>
        <img src={Pikachu} alt="pikachu" />
        <h1 className='font-[poppins]'>{usuario}</h1>
        <button className='hover:bg-red-700 h-12 w-[137.48px] font-[poppins] rounded-3xl hover:text-amber-50'>
            <NavLink to="/favoritos">Ver Favoritos</NavLink>
        </button>
    </div>

    <form className="h-12 flex gap-5 shrink-0 " onSubmit={(e) => {
        e.preventDefault()
        settermo(Pokemon)
        setQuantidade(10)
    }}>
        <input
            type="text"
            className=" w-120.75 h-12 border-red-700 border rounded-4xl font-[poppins] px-4"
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
            <div className='w-full max-w-7xl grid grid-cols-5 gap-4 p-4'>
                {Poke.map((item:Pokemon)=>(

                    <Box key={item.id} id={item.id} img={item.img} nome={item.nome} tipo={item.tipo} star={Fav.includes(String(item.id)) ? starfull:starempty} onfavoritar={()=>favControler(item)} />
                ))}
            </div>
            <button  onClick={()=>{setQuantidade((q)=>q+10)}} className='bg-red-700 h-12 w-59.25 font-[poppins] text-2xl  rounded-2xl text-white'>Mostrar Mais</button>
            <Footer/>
        </div>
        </>
    )
}


