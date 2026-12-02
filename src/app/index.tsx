import { useRouter } from "expo-router";

import { useQuestio } from "../contexto/QuestioContexto";
import { missaoConcluida, missaoDisponivel } from "../logica/jogo";
import { Inicio } from "../telas/Inicio";

export default function HomeScreen() {
    const router = useRouter();
    const { estado, tema, erroArmazenamento } = useQuestio();

    function abrir(id: number) {
        if (!missaoDisponivel(estado, id)) {
            return;
        }

        let destino: "/quiz" | "/resultado" = "/quiz";

        if (missaoConcluida(estado, id)) {
            destino = "/resultado";
        }

        router.push({
            pathname: destino,
            params: { missao: String(id), revisao: "1" }
        });
    }

    function abrirPessoal(id: number) {
        const missao = estado.personalizadas.find(item => item.id === id);

        if (!missao) {
            return;
        }

        if (missao.concluida) {
            router.push({
                pathname: "/resultado",
                params: { pessoal: String(id), revisao: "1" }
            });
        } else {
            router.push({
                pathname: "/quiz",
                params: { pessoal: String(id), origem: "inicio" }
            });
        }
    }

    function abrirGerenciamento() {
        router.push("/gerenciar");
    }

    return (
        <Inicio
            estado={estado}
            tema={tema}
            erro={erroArmazenamento}
            abrir={abrir}
            abrirPessoal={abrirPessoal}
            personalizadas={abrirGerenciamento}
        />
    );
}
