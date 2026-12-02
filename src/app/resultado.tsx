import { Redirect, useLocalSearchParams, useRouter } from "expo-router";

import { useQuestio } from "../contexto/QuestioContexto";
import { Pergunta } from "../dados/perguntas";
import {
    missaoConcluida,
    missoesOficiais,
    perguntasDaMissao,
    totalMissoesConcluidas
} from "../logica/jogo";
import { Resultado } from "../telas/Resultado";

export default function TelaResultado() {
    const router = useRouter();
    const params = useLocalSearchParams();
    const { estado, tema, reiniciar } = useQuestio();
    const pessoal = params.pessoal !== undefined;
    const id = Number(params.pessoal ?? params.missao);
    const missao = estado.personalizadas.find(item => item.id === id);
    let concluida = false;

    if (pessoal) {
        if (missao) {
            concluida = missao.concluida;
        }
    } else {
        concluida = missaoConcluida(estado, id);
    }

    if (!concluida) {
        return <Redirect href="/" />;
    }

    const totalOficiais = missoesOficiais(estado).length;
    const concluidas = totalMissoesConcluidas(estado);
    const final =
        !pessoal &&
        params.revisao !== "1" &&
        totalOficiais > 0 &&
        concluidas === totalOficiais;
    let perguntas: Pergunta[] = perguntasDaMissao(estado, id);

    if (pessoal && missao) {
        perguntas = missao.perguntas;
    } else if (final) {
        perguntas = estado.perguntas;
    }

    const acertos = perguntas.filter(pergunta => {
        return pergunta.concluida && pergunta.resposta === pergunta.correta;
    }).length;

    function jogarNovamente() {
        reiniciar(id, pessoal);
        let origem = params.origem ?? "inicio";

        if (pessoal) {
            origem = "inicio";

            if (params.origem === "gerenciar") {
                origem = "gerenciar";
            }

            router.replace({
                pathname: "/quiz",
                params: { pessoal: String(id), origem }
            });
        } else {
            router.replace({
                pathname: "/quiz",
                params: { missao: String(id), origem }
            });
        }
    }

    function voltar() {
        router.dismissTo("/");
    }

    return (
        <Resultado
            tema={tema}
            acertos={acertos}
            total={perguntas.length}
            final={final}
            totalMissoes={totalOficiais}
            repetir={jogarNovamente}
            voltar={voltar}
        />
    );
}
