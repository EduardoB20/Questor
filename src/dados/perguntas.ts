export type Pergunta = {
    id: number;
    texto: string;
    alternativas: string[];
    correta: number;
    concluida: boolean;
    resposta: number | null;
};

export type PerguntaCampanha = Pergunta & {
    missaoId: number;
};

export type MissaoPersonalizada = {
    id: number;
    nome: string;
    perguntas: Pergunta[];
    concluida: boolean;
};

export type FormularioPergunta = {
    texto: string;
    alternativas: string[];
    correta: number;
};

export type FormularioMissao = {
    nome: string;
    perguntas: FormularioPergunta[];
};

export const letras = ["A", "B", "C", "D", "E"];

export const missoes = [
    {
        id: 1,
        nome: "Fundamentos"
    },
    {
        id: 2,
        nome: "HTML e CSS"
    },
    {
        id: 3,
        nome: "JavaScript"
    },
    {
        id: 4,
        nome: "Desafio final"
    }
];

export const perguntasIniciais: PerguntaCampanha[] = [
    {
        id: 1,
        missaoId: 1,
        texto: "QUAL É A FUNÇÃO DE UM ALGORITMO?",
        alternativas: [
            "Guardar imagens",
            "Definir passos para resolver um problema",
            "Criar uma senha",
            "Aumentar a memória",
            "Instalar um aplicativo"
        ],
        correta: 1,
        concluida: false,
        resposta: null
    },
    {
        id: 2,
        missaoId: 1,
        texto: "QUAL TIPO REPRESENTA VERDADEIRO OU FALSO?",
        alternativas: ["String", "Number", "Boolean", "Array", "Object"],
        correta: 2,
        concluida: false,
        resposta: null
    },
    {
        id: 3,
        missaoId: 1,
        texto: "O QUE UMA VARIÁVEL PERMITE FAZER?",
        alternativas: [
            "Armazenar um valor",
            "Desligar o computador",
            "Criar uma tela automaticamente",
            "Apagar todo o código",
            "Mudar a internet"
        ],
        correta: 0,
        concluida: false,
        resposta: null
    },
    {
        id: 4,
        missaoId: 1,
        texto: "QUAL ESTRUTURA REPETE INSTRUÇÕES?",
        alternativas: [
            "Comentário",
            "Variável",
            "Constante",
            "Laço de repetição",
            "Texto"
        ],
        correta: 3,
        concluida: false,
        resposta: null
    },
    {
        id: 5,
        missaoId: 1,
        texto: "QUAL ESTRUTURA PERMITE TOMAR DECISÕES?",
        alternativas: ["Array", "Comentário", "String", "Import", "Condição"],
        correta: 4,
        concluida: false,
        resposta: null
    },
    {
        id: 6,
        missaoId: 2,
        texto: "QUAL LINGUAGEM É USADA PARA ESTILIZAR UM SITE?",
        alternativas: ["HTML", "CSS", "PYTHON", "SQL", "JAVA"],
        correta: 1,
        concluida: false,
        resposta: null
    },
    {
        id: 7,
        missaoId: 2,
        texto: "QUAL TAG HTML CRIA UM PARÁGRAFO?",
        alternativas: ["<div>", "<h1>", "<p>", "<img>", "<body>"],
        correta: 2,
        concluida: false,
        resposta: null
    },
    {
        id: 8,
        missaoId: 2,
        texto: "QUAL TAG CRIA UM LINK NO HTML?",
        alternativas: ["<p>", "<a>", "<span>", "<br>", "<head>"],
        correta: 1,
        concluida: false,
        resposta: null
    },
    {
        id: 9,
        missaoId: 2,
        texto: "QUAL PROPRIEDADE CSS ALTERA A COR DO TEXTO?",
        alternativas: ["background", "width", "display", "color", "margin"],
        correta: 3,
        concluida: false,
        resposta: null
    },
    {
        id: 10,
        missaoId: 2,
        texto: "QUAL PROPRIEDADE CSS CRIA ESPAÇO INTERNO?",
        alternativas: ["padding", "border", "height", "margin", "opacity"],
        correta: 0,
        concluida: false,
        resposta: null
    },
    {
        id: 11,
        missaoId: 3,
        texto: "QUAL FUNÇÃO ESCREVE NO CONSOLE DO JAVASCRIPT?",
        alternativas: [
            "print()",
            "echo()",
            "alert()",
            "console.log()",
            "input()"
        ],
        correta: 3,
        concluida: false,
        resposta: null
    },
    {
        id: 12,
        missaoId: 3,
        texto: "QUAL PALAVRA DECLARA UMA VARIÁVEL REATRIBUÍVEL?",
        alternativas: ["return", "import", "let", "new", "class"],
        correta: 2,
        concluida: false,
        resposta: null
    },
    {
        id: 13,
        missaoId: 3,
        texto: "QUAL MÉTODO TRANSFORMA OS ITENS DE UM ARRAY?",
        alternativas: ["find()", "map()", "trim()", "push()", "join()"],
        correta: 1,
        concluida: false,
        resposta: null
    },
    {
        id: 14,
        missaoId: 3,
        texto: "QUAL MÉTODO FILTRA OS ITENS DE UM ARRAY?",
        alternativas: [
            "slice()",
            "toString()",
            "replace()",
            "length",
            "filter()"
        ],
        correta: 4,
        concluida: false,
        resposta: null
    },
    {
        id: 15,
        missaoId: 3,
        texto: "QUAL OPERADOR COMPARA VALOR E TIPO?",
        alternativas: ["===", "=", "+", "!=", "=>"],
        correta: 0,
        concluida: false,
        resposta: null
    },
    {
        id: 16,
        missaoId: 4,
        texto: "QUAL HOOK GUARDA INFORMAÇÕES NO REACT?",
        alternativas: [
            "useState",
            "useImage",
            "useScreen",
            "useText",
            "useColor"
        ],
        correta: 0,
        concluida: false,
        resposta: null
    },
    {
        id: 17,
        missaoId: 4,
        texto: "QUAL COMPONENTE MOSTRA TEXTO NO REACT NATIVE?",
        alternativas: ["View", "Image", "Button", "ScrollView", "Text"],
        correta: 4,
        concluida: false,
        resposta: null
    },
    {
        id: 18,
        missaoId: 4,
        texto: "QUAL COMPONENTE RECEBE TEXTO DIGITADO?",
        alternativas: ["View", "TextInput", "Text", "Image", "ScrollView"],
        correta: 1,
        concluida: false,
        resposta: null
    },
    {
        id: 19,
        missaoId: 4,
        texto: "QUAL MÉTODO ENCONTRA O PRIMEIRO ITEM COMPATÍVEL?",
        alternativas: ["map()", "filter()", "find()", "push()", "trim()"],
        correta: 2,
        concluida: false,
        resposta: null
    },
    {
        id: 20,
        missaoId: 4,
        texto: "QUAL HOOK PERMITE ACESSAR UM CONTEXTO?",
        alternativas: [
            "useRef",
            "useEffect",
            "useMemo",
            "useContext",
            "useState"
        ],
        correta: 3,
        concluida: false,
        resposta: null
    }
];

export function perguntaVazia(): FormularioPergunta {
    return {
        texto: "",
        alternativas: ["", "", "", "", ""],
        correta: -1
    };
}
