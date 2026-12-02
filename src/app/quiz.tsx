import { useRef, useState } from "react";

import { Redirect, useLocalSearchParams } from "expo-router";

import { useQuestio } from "../contexto/QuestioContexto";
import { Pergunta } from "../dados/perguntas";
import { missaoDisponivel, perguntasDaMissao } from "../logica/jogo";
import { Perguntas } from "../telas/Perguntas";

type Selecao = {
    perguntaId: number;
    alternativa: number;
} | null;

export default function Quiz() {
    const params = useLocalSearchParams();
    const { estado, tema, responder, responderPessoal } = useQuestio();
    const pessoal = params.pessoal !== undefined;
    const [selecao, setSelecao] = useState<Selecao>(null);
    const confirmada = useRef<number | null>(null);
    let id = Number(params.missao);
    let perguntas: Pergunta[] = [];

    if (pessoal) {
        id = Number(params.pessoal);
        const missao = estado.personalizadas.find(item => item.id === id);

        if (missao) {
            perguntas = missao.perguntas;
        }
    } else {
        perguntas = perguntasDaMissao(estado, id);
    }

    const pergunta = perguntas.find(item => !item.concluida);

    if (perguntas.length === 0 || (!pessoal && !missaoDisponivel(estado, id))) {
        if (params.origem === "gerenciar") {
            return <Redirect href="/gerenciar" />;
        }

        return <Redirect href="/" />;
    }

    if (!pergunta) {
        const origem = params.origem ?? "inicio";

        if (pessoal) {
            return (
                <Redirect
                    href={{
                        pathname: "/resultado",
                        params: { pessoal: String(id), origem }
                    }}
                />
            );
        }

        return (
            <Redirect
                href={{
                    pathname: "/resultado",
                    params: { missao: String(id), origem }
                }}
            />
        );
    }

    const atual = pergunta;
    let selecionada: number | null = null;

    if (selecao && selecao.perguntaId === atual.id) {
        selecionada = selecao.alternativa;
    }

    const numero = perguntas.findIndex(item => item.id === atual.id) + 1;

    function escolher(alternativa: number) {
        if (confirmada.current === atual.id) {
            return;
        }

        setSelecao({ perguntaId: atual.id, alternativa });
    }

    function confirmarResposta() {
        if (selecionada === null || confirmada.current === atual.id) {
            return;
        }

        confirmada.current = atual.id;

        if (pessoal) {
            responderPessoal(id, atual.id, selecionada);
        } else {
            responder(atual.id, selecionada);
        }

        setSelecao(null);
    }

    return (
        <Perguntas
            pergunta={atual}
            numero={numero}
            total={perguntas.length}
            missao={id}
            tema={tema}
            selecionada={selecionada}
            escolher={escolher}
            confirmar={confirmarResposta}
            pessoal={pessoal}
        />
    );
}
