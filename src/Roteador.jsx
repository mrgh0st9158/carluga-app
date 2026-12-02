import { createBrowserRouter, Outlet, RouterProvider } from "react-router-dom";

import PaginaInicial from "./paginas/PaginaInicial/PaginaInicial";
import PaginaCriacaoVeiculo from "./paginas/PaginaCriacaoVeiculo/PaginaCriacaoVeiculo";
import PaginaListaVeiculos from "./paginas/PaginaListaVeiculos/PaginaListaVeiculos";
import PaginaCadastroUsuário from "./paginas/PaginaCadastroUsuário/PaginaCadastroUsuário";
import PaginaLogin from "./paginas/PaginaLogin/PaginaLogin";
import ValidarAutenticacao from "./ValidarAutenticação";
import PaginaPerfilUsuario from "./paginas/PaginaPerfilUsuario/PaginaPerfilUsuario";
import Cabecalho from "./componentes/Cabecalho/Cabecalho";
import Rodape from "./componentes/Rodape/Rodape";

const LayoutDefault = () => {
    return (
        <>
            <Cabecalho />
            <Outlet />
            <Rodape />
        </>
    )
}

const roteador = createBrowserRouter([
    {
        path: "",
        element: <LayoutDefault />,
        children: [

            {
                path: "cadastro-usuario",
                element: <PaginaCadastroUsuário />
            },
            {
                path: "login",
                element: <PaginaLogin />
            },
            {
                path: "",
                element: <ValidarAutenticacao />,
                children: [
                    {
                        path: "",
                        element: <PaginaInicial />
                    },
                    {
                        path: "criacao-veiculo/:id?",
                        element: <PaginaCriacaoVeiculo />
                    },
                    {
                        path: "lista-veiculos",
                        element: <PaginaListaVeiculos />
                    },
                    {
                        path: "perfil-usuario",
                        element: <PaginaPerfilUsuario />
                    },
                ]
            },
        ]
    }
])

function Roteador() {
    return (
        <RouterProvider router={roteador} />
    )
}

export default Roteador;