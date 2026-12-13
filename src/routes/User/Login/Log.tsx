import { useState } from "react";
import { useNavigate, Link } from "react-router";

export default function Login() {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const navigate = useNavigate();

  function enviar(e: React.FormEvent) {
    e.preventDefault();

    if (!email.trim() || !senha.trim()) {
      alert("Preencha email e senha.");
      return;
    }

    console.log("Email:", email);
    console.log("Senha:", senha);
    navigate("/pokedex");
  }

  return (
    <div>
      <h1>Login</h1>

      <Link to="/cadastro">Cadastrar</Link>

      <form onSubmit={enviar}>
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

        <button type="submit">Entrar</button>
      </form>
    </div>
  );
}