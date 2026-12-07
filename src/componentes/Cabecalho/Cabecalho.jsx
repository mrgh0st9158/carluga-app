import { useEffect, useState } from "react";
import { buscarUsuarioLogado } from "../../servicos/usuarios-servico";
import "./Cabecalho.css";
import { Link } from "react-router-dom";
import Avatar from "../Avatar/Avatar"
import { FaHome } from "react-icons/fa";


function Cabecalho() {
    const [usuarioLogado, setUsuarioLogado] = useState();

    useEffect(() => {
        const buscar = () => {
            if (!usuarioLogado) {
                const usuario = buscarUsuarioLogado();
                setUsuarioLogado(usuario)
            }
        }

        buscar();
    }, [usuarioLogado]);

    return (
        <header className="Cabecalho_root">
            <Link to="/">
                <FaHome size={35}/>
            </Link>

            <span>Carluga</span>

            {usuarioLogado && (
                <Link to="/perfil-usuario">
                    <Avatar nome={usuarioLogado.nome} />
                </Link>
            )}
        </header>
    )
};

export default Cabecalho;