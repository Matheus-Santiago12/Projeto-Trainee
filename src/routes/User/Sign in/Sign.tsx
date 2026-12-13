import { useState } from "react";
import { useNavigate, Link } from "react-router";

export default function Signin() {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [confirmarSenha, setConfirmarSenha] = useState("");
  const navigate = useNavigate();

  function enviar(e: React.FormEvent) {
    e.preventDefault();

    if (!nome.trim() || !email.trim() || !senha.trim() || !confirmarSenha.trim()) {
      alert("Preencha todos os campos.");
      return;
    }

    if (senha !== confirmarSenha) {
      alert("As senhas não são iguais.");
      return;
    }

    console.log("Nome:", nome);
    console.log("Email:", email);
    console.log("Senha:", senha);
    navigate("/");
  }

  return (
    <div>
      <h1>Cadastro</h1>

      <Link to="/">Já possuo cadastro</Link>

      <form onSubmit={enviar}>
        <label>Nome</label>
        <input
          type="text"
          placeholder="Digite seu nome..."
          value={nome}
          onChange={(e) => setNome(e.target.value)}
        />

        <label>Email:</label>
        <input
          type="email"
          placeholder="Digite seu email..."
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <label>Senha:</label>
        <input
          type="password"
          placeholder="Digite sua senha..."
          value={senha}
          onChange={(e) => setSenha(e.target.value)}
        />

        <label>Confirmar Senha:</label>
        <input
          type="password"
          placeholder="Confirme sua senha..."
          value={confirmarSenha}
          onChange={(e) => setConfirmarSenha(e.target.value)}
        />

        <button type="submit">Criar</button>
      </form>
    </div>
  );
}