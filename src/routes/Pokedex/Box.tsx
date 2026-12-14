import './Box.css'
import '@fontsource/poppins'; 
import '@fontsource/poppins/700.css';
import starempty from './Star 1.png'

interface BoxProp
{
    img: string,
    id:  number,
    nome: string,
    tipo: string
}

export function Box({img,id,nome,tipo}:BoxProp){
    return(
        <>
        <div className='bg-mist-900 w-60.5 h-59 flex flex-col rounded-3xl justify-center items-center'>

            <div>
                <img className='w-47.5 h-45 bg-white rounded-3xl flex justify-center items-center' src={img} alt='Pokémon'/>
            </div>
            
            <div className='flex items-center justify-between gap-5'>
                <div className='w-11.5 h-5.5 font-[poppins] text-white text-[14px] font-bold'>#{id}</div>
                <ul className=' h-9.75'>
                    <li className='font-[poppins] text-white text-[18px] font-bold'>{nome}</li>
                    <li className='font-[poppins] text-white text-[13px]'>{tipo}</li>
                </ul>
                <button   className='w-8 h-8 flex justify-center items-center text-white'> <img src={starempty} alt="star" /> </button>
            </div>
        </div>
        </>
    );
}