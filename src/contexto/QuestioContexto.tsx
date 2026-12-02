import {
    createContext,
    ReactNode,
    useContext,
    useEffect,
    useRef,
    useState
} from "react";

import { ActivityIndicator, Text, View } from "react-native";

import AsyncStorage from "@react-native-async-storage/async-storage";

import { FormularioMissao } from "../dados/perguntas";
import { cores, temaPadrao } from "../estilos/cores";
import {
    criarEstadoInicial,
    EstadoJogo,
    excluirMissaoOficial,
    excluirPergunta,
    mudarConclusaoOficial,
    mudarConclusaoPersonalizada,
    reiniciarMissao,
    responderCampanha,
    responderPersonalizada,
    restaurarEstado,
    salvarMissaoOficial,
    salvarPergunta
} from "../logica/jogo";

type QuestioContextoTipo = {
    estado: EstadoJogo;
    tema: typeof temaPadrao;
    responder: (id: number, resposta: number) => void;
    responderPessoal: (
        missaoId: number,
        perguntaId: number,
        resposta: number
    ) => void;
    reiniciar: (id: number, pessoal?: boolean) => void;
    concluir: (id: number, pessoal?: boolean) => void;
    excluir: (id: number, pessoal?: boolean) => void;
    salvar: (
        id: number | null,
        dados: FormularioMissao,
        pessoal?: boolean
    ) => void;
    erroArmazenamento: boolean;
};

type PropriedadesQuestioProvider = {
    children: ReactNode;
};

const chave = "questor:v2";

const QuestioContexto = createContext<QuestioContextoTipo | null>(null);

export function QuestioProvider({ children }: PropriedadesQuestioProvider) {
    const [estado, setEstado] = useState<EstadoJogo>(criarEstadoInicial);
    const [carregado, setCarregado] = useState(false);
    const [erroArmazenamento, setErroArmazenamento] = useState(false);
    const podeSalvar = useRef(true);
    const fila = useRef<Promise<void>>(Promise.resolve());
    useEffect(() => {
        let ativo = true;

        async function carregarProgresso() {
            try {
                const valor = await AsyncStorage.getItem(chave);

                if (ativo) {
                    setEstado(restaurarEstado(valor));
                }
            } catch {
                if (ativo) {
                    podeSalvar.current = false;
                    setErroArmazenamento(true);
                }
            } finally {
                if (ativo) {
                    setCarregado(true);
                }
            }
        }

        carregarProgresso();

        return () => {
            ativo = false;
        };
    }, []);
    useEffect(() => {
        if (!carregado || !podeSalvar.current) {
            return;
        }

        const json = JSON.stringify(estado);

        async function gravarProgresso() {
            await AsyncStorage.setItem(chave, json);
        }

        function mostrarErro() {
            setErroArmazenamento(true);
        }

        fila.current = fila.current
            .catch(() => {})
            .then(gravarProgresso)
            .catch(mostrarErro);
    }, [estado, carregado]);

    function responder(id: number, resposta: number) {
        setEstado(anterior => {
            return responderCampanha(anterior, id, resposta);
        });
    }

    function responderPessoal(
        missaoId: number,
        perguntaId: number,
        resposta: number
    ) {
        setEstado(anterior => {
            return responderPersonalizada(
                anterior,
                missaoId,
                perguntaId,
                resposta
            );
        });
    }

    function reiniciar(id: number, pessoal = false) {
        setEstado(anterior => {
            return reiniciarMissao(anterior, id, pessoal);
        });
    }

    function concluir(id: number, pessoal = true) {
        setEstado(anterior => {
            if (!pessoal) {
                return mudarConclusaoOficial(anterior, id);
            }

            const personalizadas = mudarConclusaoPersonalizada(
                anterior.personalizadas,
                id
            );

            return { ...anterior, personalizadas };
        });
    }

    function excluir(id: number, pessoal = true) {
        setEstado(anterior => {
            if (!pessoal) {
                return excluirMissaoOficial(anterior, id);
            }

            const personalizadas = excluirPergunta(anterior.personalizadas, id);

            return { ...anterior, personalizadas };
        });
    }

    function salvar(
        id: number | null,
        dados: FormularioMissao,
        pessoal = true
    ) {
        setEstado(anterior => {
            if (!pessoal && id !== null) {
                return salvarMissaoOficial(anterior, id, dados);
            }

            const personalizadas = salvarPergunta(
                anterior.personalizadas,
                id,
                dados
            );

            return { ...anterior, personalizadas };
        });
    }

    if (!carregado) {
        return (
            <View
                style={{
                    flex: 1,
                    backgroundColor: cores.fundo,
                    justifyContent: "center",
                    alignItems: "center"
                }}
            >
                <ActivityIndicator color={cores.azul} />
                <Text style={{ color: cores.branco, marginTop: 12 }}>
                    Carregando progresso...
                </Text>
            </View>
        );
    }

    return (
        <QuestioContexto.Provider
            value={{
                estado,
                tema: temaPadrao,
                erroArmazenamento,
                responder,
                responderPessoal,
                reiniciar,
                concluir,
                excluir,
                salvar
            }}
        >
            {children}
        </QuestioContexto.Provider>
    );
}

export function useQuestio() {
    const contexto = useContext(QuestioContexto);

    if (!contexto) {
        throw new Error("O contexto do Questor não foi encontrado.");
    }

    return contexto;
}
