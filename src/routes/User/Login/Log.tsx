import { useState } from "react";
import { useNavigate, Link } from "react-router";
import tituloPokedex from "../images/titlepokedex.png";
import iconePokebola from "../images/iconepokebola.png";
import boneco1 from "../images/boneco1.png";

export default function Login() {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const navigate = useNavigate();

  async function enviar(e: React.FormEvent) {
    e.preventDefault();

    if (!email.trim() || !senha.trim()) {
      alert("Preencha email e senha.");
      return;
    }

    try {
      const resposta = await fetch("http://localhost:3000/api/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          pass: senha,
        }),
      });

      const dados = await resposta.text();

      if (!resposta.ok) {
        alert(dados || "Erro ao realizar login.");
        return;
      }

      localStorage.setItem("token", dados);
      navigate("/pokedex");
    } catch {
      alert("Não foi possível conectar ao servidor.");
    }
  }

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-[#404040] flex flex-col items-center justify-center px-4 py-8">
      <img
        src={tituloPokedex}
        alt="Pokédex"
        className="w-56 sm:w-80 md:w-[420px] mb-5 z-10"
      />

      <div className="w-full max-w-4xl z-10">
        <div className="flex justify-end mb-2">
          <Link
            to="/cadastro"
            className="bg-[#FF1C1C] hover:bg-red-700 text-white text-lg sm:text-xl font-bold px-5 py-1.5 rounded-[12px] transition"
          >
            Cadastrar
          </Link>
        </div>

        <div className="w-full rounded-[22px] overflow-hidden shadow-xl">
          <div className="bg-[#141414] px-6 sm:px-10 py-4 flex items-center justify-between">
            <h1 className="text-white text-3xl sm:text-5xl font-bold">Login</h1>
            <img
              src={iconePokebola}
              alt="Pokébola"
              className="w-12 h-12 sm:w-16 sm:h-16"
            />
          </div>

          <div className="bg-[#ACACAC] px-6 sm:px-14 py-8 sm:py-10">
            <form onSubmit={enviar} className="flex flex-col gap-5">
              <div className="flex flex-col gap-2">
                <label className="text-white text-base font-medium">
                  Email:
                </label>
                <input
                  type="email"
                  placeholder="Digite seu email..."
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-white text-neutral-900 placeholder:text-[#9B9B9B] text-base font-medium px-5 py-3.5 rounded-[22px] outline-none"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-white text-base font-medium">
                  Senha:
                </label>
                <input
                  type="password"
                  placeholder="Digite sua senha..."
                  value={senha}
                  onChange={(e) => setSenha(e.target.value)}
                  className="w-full bg-white text-neutral-900 placeholder:text-[#9B9B9B] text-base font-medium px-5 py-3.5 rounded-[22px] outline-none"
                />
              </div>

              <button
                type="submit"
                className="mt-3 mx-auto w-full max-w-xs bg-[#FF1C1C] hover:bg-red-700 text-white text-2xl sm:text-[32px] font-bold py-3 rounded-[22px] cursor-pointer transition"
              >
                Entrar
              </button>
            </form>
          </div>
        </div>
      </div>

      <img
        src={boneco1}
        alt="Personagem"
        className="hidden md:block fixed -bottom-6 -right-6 w-56 lg:w-80 pointer-events-none select-none"
      />
    </div>
  );
}
