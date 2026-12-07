import Principal from "../../componentes/Principal/Principal"
import { buscarUsuarioLogado, logoutUsuario } from "../../servicos/usuarios-servico";
import CampoCustomizado from "../../componentes/CampoCustomizado/CampoCustomizado";
import BotaoCustomizado from "../../componentes/BotaoCustomizado/BotaoCustomizado";
import "./PaginaPerfilUsuario.css"
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import Avatar from "../../componentes/Avatar/Avatar";

function PaginaPerfilUsuario() {
    const navigate = useNavigate();

    const usuarioLogado = buscarUsuarioLogado();
    const [usuarioSelecionado, setUsuarioSelecionado] = useState(null);
    const [fotoUsuario, setFotoUsuario] = useState();

    const sair = () => {
        logoutUsuario()
        navigate("/login")
    }

    const solicitarExclusao = (usuario) => {
        setUsuarioSelecionado(usuario)
        setModalAberto(true);
        //a modificar
    }

    return (
        <Principal titulo="Meu Perfil" voltarPara="/">
            <label htmlFor="fotoUsuario" style={{ cursor: "pointer", margin: "0 auto" }} >
                <Avatar nome={usuarioLogado.nome} imagem={fotoUsuario} tamanho={128} />
                <CampoCustomizado
                    id="fotoUsuario"
                    type="file"
                    accept="image/*"
                    style={{ display: "none" }}
                    onChange={(e) => {
                        const imagem = e.target.files[0];
                        if (imagem) {
                            const reader = new FileReader();
                            reader.onload = (event) => {
                                setFotoUsuario(event.target.result);
                            };
                            reader.readAsDataURL(imagem);
                        }
                    }}
                />
            </label>

            <CampoCustomizado label="Nome" value={usuarioLogado.nome} disabled />
            <CampoCustomizado label="Email" value={usuarioLogado.email} disabled />

            <BotaoCustomizado tipo="primario" aoClicar={sair}>Sair</BotaoCustomizado>
        </Principal>
    )
};

export default PaginaPerfilUsuario;