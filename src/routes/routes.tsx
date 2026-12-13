import { BrowserRouter, Route, Routes } from "react-router";
import Pokedex from "./Pokedex/Pokedex";
import Login from "./User/Login/Log"
import Signin from "./User/Sign in/Sign";
import Favoritos from "./Pokedex/favoritos";
import { Box } from "./Pokedex/Box";
export default function Rotas(){
    return(
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Login/>} />
                <Route path="/cadastro" element={<Signin/>} /> 
                <Route path="/pokedex" element={<Pokedex/>} />
                <Route path="/favoritos" element={<Favoritos/>} />
                <Route path="/Box" element={<Box/>} />

            </Routes>
        </BrowserRouter>
        );
    
}