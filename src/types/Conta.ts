import { Transacao } from "./Transacao.js";
import { TipoTransacao } from "./TipoTransacao.js";
import { GrupoTransacao } from "./GrupoTransacao.js";

let saldo: number = JSON.parse(localStorage.getItem("saldo") || "0");
const transacoes: Transacao[] = JSON.parse(localStorage.getItem("transacoes") || "[]", (key: string, value: string) => {
    if (key === "data") {
        return new Date(value);
    }
    return value;
});

function debitar(valor: number): void {
    if (valor <= 0) {
        throw new Error("Valor de depósito deve ser maior que zero!");
    }

    if (valor > saldo) {
        throw new Error("Saldo insuficiente!");
    }

    saldo -= valor;
    localStorage.setItem("saldo", saldo.toString());
}

function depositar(valor: number): void {
    if (valor <= 0) {
        throw new Error("Valor de depósito deve ser maior que zero!");
    }
    saldo += valor;
    localStorage.setItem("saldo", saldo.toString());
}

const Conta = {
    getSaldo() {
        return saldo;
    },

    getDataAcesso() {
        return new Date();
    },

    getGruposTransacao(): GrupoTransacao[] {
        const gruposTransacoes: GrupoTransacao[] = [];
        const listaTransacoes: Transacao[] = structuredClone(transacoes); // cópia de transações para não alterar a original
        const transacoesOrdenadas: Transacao[] = listaTransacoes.sort((t1, t2) => t2.data.getTime() - t1.data.getTime()); // ordena da mais recente para a mais antiga
        let labelAtualGrupoTransacao: string = "";

        for (let transacao of transacoesOrdenadas) {
            let labelGrupoTransacao:string = transacao.data.toLocaleDateString("pt-BR", { day: "2-digit", month: "long", year: "numeric" });

            // verifica se existe um grupo de transações de um mês/ano, se não existir é criado
            if (labelAtualGrupoTransacao != labelGrupoTransacao) {
                labelAtualGrupoTransacao = labelGrupoTransacao;
                gruposTransacoes.push({
                    label: labelGrupoTransacao,
                    transacoes: []
                });
            }
            gruposTransacoes.at(-1)!.transacoes.push(transacao);
        }
        return gruposTransacoes;
    },

    registrarTransacao(novaTransacao: Transacao): void {
        if (novaTransacao.tipoTransacao == TipoTransacao.DEPOSITO) {
            depositar(novaTransacao.valor);
        }
        else if (novaTransacao.tipoTransacao == TipoTransacao.TRANSFERENCIA || novaTransacao.tipoTransacao == TipoTransacao.PAGAMENTO_BOLETO) {
            debitar(novaTransacao.valor);
        }
        else {
            throw new Error("Tipo de transação inválida!");
        }

        transacoes.push(novaTransacao);
        console.log(this.getGruposTransacao());
        localStorage.setItem("transacoes", JSON.stringify(transacoes));
    }
}

export default Conta;