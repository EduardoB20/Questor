import { StyleSheet, View } from "react-native";

import { Botao, Tela, Tema, Texto, useEstilos } from "../componentes/Interface";
import { cores } from "../estilos/cores";

type PropriedadesExcluir = {
    nome: string;
    tema: Tema;
    excluir: () => void;
    cancelar: () => void;
};

export function Excluir(props: PropriedadesExcluir) {
    return (
        <Tela>
            <ConteudoExcluir {...props} />
        </Tela>
    );
}

function ConteudoExcluir({
    nome,
    tema,
    excluir,
    cancelar
}: PropriedadesExcluir) {
    const estilos = useEstilos(modelos);
    const nomeLongo = nome.length > 25;

    return (
        <View style={estilos.conteudo}>
            <Texto tamanho={22} negrito style={estilos.titulo}>
                MISSÕES PERSONALIZADAS
            </Texto>
            <View style={estilos.aviso}>
                <Texto
                    tamanho={28}
                    negrito
                    alinhar="center"
                    style={estilos.pergunta}
                >
                    Excluir missão?
                </Texto>
                <View style={estilos.areaNome}>
                    <Texto
                        tamanho={23}
                        negrito
                        alinhar="center"
                        linhas={2}
                        style={nomeLongo ? estilos.nomeLongo : estilos.nome}
                    >
                        {nome}
                    </Texto>
                </View>
                <Texto
                    tamanho={19}
                    cor={cores.cinza}
                    alinhar="center"
                    linhas={2}
                    style={estilos.mensagem}
                >
                    Essa ação não pode ser desfeita.
                </Texto>
                <Botao
                    texto="EXCLUIR"
                    tema={tema}
                    cor={cores.vermelho}
                    acao={excluir}
                    style={estilos.excluir}
                />
            </View>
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
        paddingHorizontal: 21,
        paddingBottom: 28
    },
    titulo: {
        height: 26
    },
    aviso: {
        height: 315,
        marginTop: 68,
        paddingTop: 37,
        paddingHorizontal: 22,
        backgroundColor: cores.cartao,
        borderRadius: 12
    },
    pergunta: {
        height: 33
    },
    areaNome: {
        height: 77
    },
    nome: {
        height: 27,
        marginTop: 24
    },
    nomeLongo: {
        height: 48,
        marginTop: 16
    },
    mensagem: {
        height: 22
    },
    excluir: {
        marginTop: 41
    },
    cancelar: {
        marginTop: "auto"
    }
});
