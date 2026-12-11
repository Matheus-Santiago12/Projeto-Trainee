import './Footer.css'
import '@fontsource/poppins';
export function Footer(){

    return(
        <>
            <footer className=' flex justify-center items-center min-w-screen h-[83px] bg-gray-800'>
                <ul>
                    <li className='font-[poppins] text-[16px] text-white'>COPYRIGHT Ⓒ 2026 - POKÉDEX </li>
                    <li className='font-[poppins] text-[16px] text-white' >Desenvolvido por João Daniel, João Pedro e Matheus Santiago</li>
                </ul>
            </footer>
        </>
    )
}