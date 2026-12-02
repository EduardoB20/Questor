import { Redirect, useLocalSearchParams, useRouter } from "expo-router";

import { useQuestio } from "../contexto/QuestioContexto";
import { listarGerenciamento } from "../logica/jogo";
import { Excluir } from "../telas/Excluir";

export default function TelaExcluir() {
    const params = useLocalSearchParams();
    const router = useRouter();
    const { estado, tema, excluir } = useQuestio();
    const id = Number(params.id);
    const pessoal = params.oficial !== "1";
    const missao = listarGerenciamento(estado).find(item => {
        return item.id === id && item.pessoal === pessoal;
    });

    function confirmarExclusao() {
        excluir(id, pessoal);
        router.dismissTo("/gerenciar");
    }

    function cancelar() {
        router.dismissTo("/gerenciar");
    }

    if (!missao) {
        return <Redirect href="/gerenciar" />;
    }

    return (
        <Excluir
            nome={missao.nome}
            tema={tema}
            excluir={confirmarExclusao}
            cancelar={cancelar}
        />
    );
}
