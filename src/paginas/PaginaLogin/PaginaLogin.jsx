import "./PaginaLogin.css"
import Principal from "../../componentes/Principal/Principal";
import CampoCustomizado from "../../componentes/CampoCustomizado/CampoCustomizado";
import BotaoCustomizado from "../../componentes/BotaoCustomizado/BotaoCustomizado";
import { useState } from "react";
import { toast } from "react-toastify";
import { loginUsuario } from "../../servicos/usuarios-servico";

function PaginaLogin() {
    const [formLogin, setFormLogin] = useState({
        email: "",
        senha: "",
    });

    const entrar = () => {
        try {
            if (!formLogin.email || !formLogin.senha) {
                throw new Error("Preencha todos os campos.")
            }
            loginUsuario(formLogin)
            window.location.href = "/"
        } catch (error) {
            toast.error("Usuário inválido") 
        }
    }

    return (
        <Principal titulo="Login" >

            <img
                src="/logo.png"
                alt=""
                className="PaginaLogin_logo"
            />

            <h2 className="PaginaLogin_titulo">Login</h2>

            <CampoCustomizado
                label="Email"
                type="email"
                value={formLogin.email}
                onChange={(e) => setFormLogin({ ...formLogin, email: e.target.value })}
            />
            <CampoCustomizado
                label="Senha"
                type="password"
                value={formLogin.senha}
                onChange={(e) => setFormLogin({ ...formLogin, senha: e.target.value })}
            />

            <BotaoCustomizado tipo="primario" aoClicar={entrar}>
                Entrar
            </BotaoCustomizado>

            <span className="PaginaLogin_linkCadastro">
                Não tem uma conta?
                <a href="/cadastro-usuario">Cadastre-se</a>
            </span>
        </Principal>
    )
}

export default PaginaLogin;