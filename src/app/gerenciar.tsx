import { useRouter } from "expo-router";

import { useQuestio } from "../contexto/QuestioContexto";
import { listarGerenciamento } from "../logica/jogo";
import { MissoesPersonalizadas } from "../telas/MissoesPersonalizadas";

export default function Gerenciar() {
    const router = useRouter();
    const { estado, tema, concluir } = useQuestio();
    const itens = listarGerenciamento(estado);

    function editar(id: number, pessoal: boolean) {
        let oficial = "1";

        if (pessoal) {
            oficial = "0";
        }

        router.push({
            pathname: "/editar",
            params: { id: String(id), oficial }
        });
    }

    function excluir(id: number, pessoal: boolean) {
        let oficial = "1";

        if (pessoal) {
            oficial = "0";
        }

        router.push({
            pathname: "/excluir",
            params: { id: String(id), oficial }
        });
    }

    function jogar(id: number, pessoal: boolean) {
        const missao = itens.find(item => {
            return item.id === id && item.pessoal === pessoal;
        });

        if (!missao) {
            return;
        }

        let destino: "/quiz" | "/resultado" = "/quiz";

        if (missao.concluida) {
            destino = "/resultado";
        }

        if (pessoal) {
            router.push({
                pathname: destino,
                params: {
                    pessoal: String(id),
                    origem: "gerenciar",
                    revisao: "1"
                }
            });
        } else {
            router.push({
                pathname: destino,
                params: {
                    missao: String(id),
                    origem: "gerenciar",
                    revisao: "1"
                }
            });
        }
    }

    function cadastrar() {
        router.push("/editar");
    }

    function voltar() {
        router.dismissTo("/");
    }

    return (
        <MissoesPersonalizadas
            itens={itens}
            tema={tema}
            concluir={concluir}
            editar={editar}
            excluir={excluir}
            jogar={jogar}
            cadastrar={cadastrar}
            voltar={voltar}
        />
    );
}
