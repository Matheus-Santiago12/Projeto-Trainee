import './Log.css'

export default function Login(){
    return(
        <>
        <div className='flex justify-center items-center'>
            <img src="" alt="" />
            <Caixa/>
        </div>
        </>
    )
}

export function Caixa(){
    return(
        <div>
            <div>

            </div>
            
            <div>
                <form onSubmit={(e) => e.preventDefault()}>
                    <span>Nome:</span>
                    <input type="text" />
                    <span>Email:</span>
                    <input type="text" />
                    <span>Senha:</span>
                    <input type="text" />
                    <button type='submit'>Entrar</button>
                </form>
            </div>
        </div>
    )
}