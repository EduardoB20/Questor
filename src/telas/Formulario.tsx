import { useState } from "react";

import { StyleSheet, View } from "react-native";

import {
    Botao,
    Campo,
    Tela,
    Tema,
    Texto,
    useEstilos
} from "../componentes/Interface";
import {
    FormularioMissao,
    FormularioPergunta,
    letras,
    perguntaVazia
} from "../dados/perguntas";
import { cores } from "../estilos/cores";

type PropriedadesFormulario = {
    dados: FormularioMissao;
    alterar: (dados: FormularioMissao) => void;
    salvar: () => void;
    cancelar: () => void;
    editar?: boolean;
    tema: Tema;
    erro?: string;
};

export function Formulario(props: PropriedadesFormulario) {
    return (
        <Tela altura={props.erro ? 872 : 848}>
            <ConteudoFormulario {...props} />
        </Tela>
    );
}

function ConteudoFormulario({
    dados,
    alterar,
    salvar,
    cancelar,
    editar = false,
    tema,
    erro = ""
}: PropriedadesFormulario) {
    const estilos = useEstilos(modelos);
    const [indice, setIndice] = useState(0);
    const [campoAtivo, setCampoAtivo] = useState<string | null>(null);

    const atual = Math.min(indice, dados.perguntas.length - 1);
    const pergunta = dados.perguntas[atual];

    function foco(campo: string) {
        function aoFocar() {
            setCampoAtivo(campo);
        }

        function aoDesfocar() {
            setCampoAtivo(atual => {
                if (atual === campo) {
                    return null;
                }

                return atual;
            });
        }

        return { aoFocar, aoDesfocar };
    }

    function bordaCampo(campo: string) {
        let borda = cores.neutro;
        let espessura = 1.5;

        if (campoAtivo === campo) {
            borda = tema.cor;
            espessura = 2;
        }

        return { borda, espessura };
    }

    function alterarPergunta(nova: FormularioPergunta) {
        const perguntas = dados.perguntas.slice();
        perguntas[atual] = nova;
        alterar({ ...dados, perguntas });
    }

    function alterarNome(nome: string) {
        alterar({ ...dados, nome });
    }

    function alterarTexto(texto: string) {
        alterarPergunta({ ...pergunta, texto });
    }

    function alterarAlternativa(indice: number, texto: string) {
        const alternativas = pergunta.alternativas.slice();
        alternativas[indice] = texto;

        alterarPergunta({ ...pergunta, alternativas });
    }

    function selecionarCorreta(indice: number) {
        alterarPergunta({ ...pergunta, correta: indice });
    }

    function perguntaAnterior() {
        setIndice(atual - 1);
    }

    function proximaPergunta() {
        setIndice(atual + 1);
    }

    function adicionar() {
        const perguntas = dados.perguntas.slice();
        perguntas.push(perguntaVazia());
        alterar({ ...dados, perguntas });
        setIndice(dados.perguntas.length);
    }

    function remover() {
        if (dados.perguntas.length <= 1) {
            return;
        }

        const perguntas = dados.perguntas.slice();
        perguntas.splice(atual, 1);
        alterar({ ...dados, perguntas });
        setIndice(Math.max(0, atual - 1));
    }

    return (
        <View style={estilos.conteudo}>
            <Texto tamanho={28} negrito style={estilos.titulo}>
                {editar ? "EDITAR MISSÃO" : "NOVA MISSÃO"}
            </Texto>
            <Texto tamanho={17} negrito style={estilos.nome}>
                Nome da missão
            </Texto>
            <Campo
                valor={dados.nome}
                alterar={alterarNome}
                placeholder="Digite o nome"
                tema={tema}
                style={estilos.campoNome}
                {...bordaCampo("nome")}
                {...foco("nome")}
            />
            <Texto tamanho={17} negrito style={estilos.numeroPergunta}>
                {`Pergunta ${atual + 1} de ${dados.perguntas.length}`}
            </Texto>
            <Campo
                valor={pergunta.texto}
                alterar={alterarTexto}
                placeholder="Digite a pergunta"
                tema={tema}
                style={estilos.campoPergunta}
                {...bordaCampo("pergunta")}
                {...foco("pergunta")}
            />
            <View style={estilos.alternativas}>
                {letras.map((letra, indice) => (
                    <Campo
                        key={letra}
                        letra={letra}
                        valor={pergunta.alternativas[indice]}
                        alterar={texto => alterarAlternativa(indice, texto)}
                        placeholder={`Digite a alternativa ${letra}`}
                        tema={tema}
                        style={estilos.campoAlternativa}
                        {...bordaCampo(letra)}
                        {...foco(letra)}
                    />
                ))}
            </View>
            <Texto tamanho={17} negrito style={estilos.respostaCorreta}>
                Resposta correta
            </Texto>
            <View style={estilos.respostas}>
                {letras.map((letra, indice) => {
                    const marcada = pergunta.correta === indice;

                    return (
                        <Botao
                            key={letra}
                            texto={letra}
                            tamanho={18}
                            tema={tema}
                            cor={marcada ? tema.cor : cores.cartao}
                            corTexto={marcada ? tema.texto : cores.branco}
                            borda={marcada ? tema.cor : cores.neutro}
                            acao={() => selecionarCorreta(indice)}
                            style={estilos.resposta}
                        />
                    );
                })}
            </View>
            <View style={estilos.navegacao}>
                <Botao
                    texto="‹"
                    tamanho={23}
                    tema={tema}
                    cor={cores.cartao}
                    desativado={atual === 0}
                    acao={perguntaAnterior}
                    style={estilos.seta}
                />
                <Botao
                    texto="›"
                    tamanho={23}
                    tema={tema}
                    cor={cores.cartao}
                    desativado={atual === dados.perguntas.length - 1}
                    acao={proximaPergunta}
                    style={estilos.seta}
                />
                <Botao
                    texto="+ PERGUNTA"
                    tamanho={15}
                    tema={tema}
                    acao={adicionar}
                    style={estilos.adicionar}
                />
                <Botao
                    texto="Remover"
                    tamanho={14}
                    tema={tema}
                    cor={cores.cartao}
                    corTexto={
                        dados.perguntas.length === 1 ? cores.cinza : "#F29AA4"
                    }
                    desativado={dados.perguntas.length === 1}
                    acao={remover}
                    style={estilos.remover}
                />
            </View>
            {erro !== "" && (
                <Texto
                    tamanho={14}
                    cor={cores.erroTexto}
                    linhas={2}
                    style={estilos.erro}
                >
                    {erro}
                </Texto>
            )}
            <Botao
                texto={editar ? "SALVAR ALTERAÇÕES" : "CADASTRAR MISSÃO"}
                tema={tema}
                acao={salvar}
                style={[estilos.salvar, erro !== "" && estilos.salvarComErro]}
            />
            <Botao
                texto="CANCELAR"
                tema={tema}
                cor={cores.cartao}
                acao={cancelar}
                style={estilos.cancelar}
            />
        </View>
    );
}

const modelos = StyleSheet.create({
    conteudo: {
        flex: 1,
        marginTop: 4,
        paddingHorizontal: 21
    },
    titulo: {
        height: 33
    },
    nome: {
        height: 20,
        marginTop: 10
    },
    campoNome: {
        marginTop: 4
    },
    numeroPergunta: {
        height: 20,
        marginTop: 9
    },
    campoPergunta: {
        height: 44,
        marginTop: 4
    },
    alternativas: {
        marginTop: 12,
        gap: 8
    },
    campoAlternativa: {
        height: 38
    },
    respostaCorreta: {
        height: 20,
        marginTop: 13
    },
    respostas: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginTop: 6
    },
    resposta: {
        width: 40,
        height: 40
    },
    navegacao: {
        flexDirection: "row",
        gap: 8,
        marginTop: 15
    },
    seta: {
        width: 45,
        height: 38
    },
    adicionar: {
        width: 146,
        height: 38
    },
    remover: {
        width: 82,
        height: 38
    },
    erro: {
        height: 30,
        marginTop: 7
    },
    salvar: {
        marginTop: 24
    },
    salvarComErro: {
        marginTop: 11
    },
    cancelar: {
        marginTop: 14
    }
});
