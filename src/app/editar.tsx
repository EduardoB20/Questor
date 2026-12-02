import { useState } from "react";

import { Redirect, useLocalSearchParams, useRouter } from "expo-router";

import { useQuestio } from "../contexto/QuestioContexto";
import { FormularioMissao, perguntaVazia } from "../dados/perguntas";
import { listarGerenciamento, validarFormulario } from "../logica/jogo";
import { Formulario } from "../telas/Formulario";

export default function Editar() {
    const router = useRouter();
    const params = useLocalSearchParams();
    const { estado, tema, salvar } = useQuestio();
    const pessoal = params.oficial !== "1";
    let id: number | null = null;

    if (params.id !== undefined) {
        id = Number(params.id);
    }

    const existente = listarGerenciamento(estado).find(item => {
        return item.id === id && item.pessoal === pessoal;
    });

    const [dados, setDados] = useState<FormularioMissao>(carregarFormulario);
    const [erro, setErro] = useState("");

    function carregarFormulario(): FormularioMissao {
        if (!existente) {
            return {
                nome: "",
                perguntas: [perguntaVazia()]
            };
        }

        const perguntas = existente.perguntas.map(pergunta => {
            return {
                texto: pergunta.texto,
                alternativas: [...pergunta.alternativas],
                correta: pergunta.correta
            };
        });

        return { nome: existente.nome, perguntas };
    }

    function alterarDados(novos: FormularioMissao) {
        setDados(novos);
        setErro("");
    }

    function salvarDados() {
        const erroValidacao = validarFormulario(dados);

        if (erroValidacao) {
            setErro(erroValidacao);

            return;
        }

        salvar(id, dados, pessoal);
        router.dismissTo("/gerenciar");
    }

    function cancelar() {
        router.dismissTo("/gerenciar");
    }

    if (id !== null && !existente) {
        return <Redirect href="/gerenciar" />;
    }

    return (
        <Formulario
            dados={dados}
            alterar={alterarDados}
            salvar={salvarDados}
            cancelar={cancelar}
            editar={id !== null}
            tema={tema}
            erro={erro}
        />
    );
}
