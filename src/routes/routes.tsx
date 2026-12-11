import { BrowserRouter, Route, Routes } from "react-router";
import Pokedex from "./Pokedex/Pokedex";
import Login from "./User/Login/Log"
import Signin from "./User/Sign in/Sign";
export default function Rotas(){
    return(
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Login/>} />
                <Route path="/cadastro" element={<Signin/>} /> 
                <Route path="/pokedex" element={<Pokedex/>} />
            </Routes>
        </BrowserRouter>
        );
    
}