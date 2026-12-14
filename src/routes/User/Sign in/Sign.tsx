import { useState } from "react";
import { useNavigate, Link } from "react-router";
import tituloPokedex from "../images/titlepokedex.png";
import iconePokebola from "../images/iconepokebola.png";
import boneco2 from "../images/boneco2.png";

export default function Signin() {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [confirmarSenha, setConfirmarSenha] = useState("");
  const navigate = useNavigate();

  async function enviar(e: React.FormEvent) {
    e.preventDefault();

    if (!nome.trim() || !email.trim() || !senha.trim() || !confirmarSenha.trim()) {
      alert("Preencha todos os campos.");
      return;
    }

    if (senha.length < 8) {
      alert("A senha precisa ter no mínimo 8 caracteres.");
      return;
    }

    if (senha !== confirmarSenha) {
      alert("As senhas não são iguais.");
      return;
    }

    try {
      const resposta = await fetch("http://localhost:3000/api/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: nome,
          email,
          pass: senha,
        }),
      });

      if (!resposta.ok) {
        const erro = await resposta.text();
        alert(erro || "Erro ao realizar cadastro.");
        return;
      }

      alert("Cadastro realizado com sucesso!");
      navigate("/");
    } catch {
      alert("Não foi possível conectar ao servidor.");
    }
  }

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-[#404040] flex flex-col items-center justify-center px-4 py-8">
      <div className="w-full max-w-4xl flex flex-col sm:flex-row items-center justify-between gap-4 mb-5 z-10">
        <img
          src={tituloPokedex}
          alt="Pokédex"
          className="w-44 sm:w-56"
        />

        <Link
          to="/"
          className="bg-[#FF1C1C] hover:bg-red-700 text-white text-lg sm:text-xl font-bold px-5 py-1.5 rounded-[12px] transition"
        >
          Já possuo cadastro
        </Link>
      </div>

      <div className="w-full max-w-4xl rounded-[22px] overflow-hidden shadow-xl z-10">
        <div className="bg-[#141414] px-6 sm:px-10 py-4 flex items-center justify-between">
          <h1 className="text-white text-3xl sm:text-5xl font-bold">Cadastro</h1>
          <img
            src={iconePokebola}
            alt="Pokébola"
            className="w-12 h-12 sm:w-16 sm:h-16"
          />
        </div>

        <div className="bg-[#ACACAC] px-6 sm:px-14 py-7 sm:py-9">
          <form onSubmit={enviar} className="flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-white text-base font-medium">Nome</label>
              <input
                type="text"
                placeholder="Digite seu nome..."
                value={nome}
                onChange={(e) => setNome(e.target.value)}
                className="w-full bg-white text-neutral-900 placeholder:text-[#9B9B9B] text-base font-medium px-5 py-3 rounded-[22px] outline-none"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-white text-base font-medium">
                Email:
              </label>
              <input
                type="email"
                placeholder="Digite seu email..."
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-white text-neutral-900 placeholder:text-[#9B9B9B] text-base font-medium px-5 py-3 rounded-[22px] outline-none"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-white text-base font-medium">
                Senha:
              </label>
              <input
                type="password"
                placeholder="Digite sua senha..."
                value={senha}
                onChange={(e) => setSenha(e.target.value)}
                className="w-full bg-white text-neutral-900 placeholder:text-[#9B9B9B] text-base font-medium px-5 py-3 rounded-[22px] outline-none"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-white text-base font-medium">
                Confirmar Senha:
              </label>
              <input
                type="password"
                placeholder="Confirme sua senha..."
                value={confirmarSenha}
                onChange={(e) => setConfirmarSenha(e.target.value)}
                className="w-full bg-white text-neutral-900 placeholder:text-[#9B9B9B] text-base font-medium px-5 py-3 rounded-[22px] outline-none"
              />
            </div>

            <button
              type="submit"
              className="mt-2 mx-auto w-full max-w-xs bg-[#FF1C1C] hover:bg-red-700 text-white text-2xl sm:text-[32px] font-bold py-3 rounded-[22px] cursor-pointer transition"
            >
              Criar
            </button>
          </form>
        </div>
      </div>

      <img
        src={boneco2}
        alt="Personagem"
        className="hidden md:block fixed -bottom-6 -left-4 w-52 lg:w-72 pointer-events-none select-none"
      />
    </div>
  );
}
