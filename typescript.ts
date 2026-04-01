let valor: number = 3000;
let nome: string = "";
let isPay: boolean = false;
let qualquer: any = "";
qualquer = 22;

// Arrays
const lista:number[] = [];
lista.push(22, 123, 50.4);

// Tipos Personalizados (Type Alias)
type Transacao = {
    tipoTransacao: tipoTransacao;
    data: Date;
    valor: number;
}

// Enum
enum tipoTransacao{
    DEPOSITO = "Depósito",
    TRANSFERENCIA = "Transferência",
    PAGAMENTO_BOLETO = "Pagamento de Boleto"
}

const novaTransacao: Transacao = {
    tipoTransacao: tipoTransacao.PAGAMENTO_BOLETO,
    data: new Date(),
    valor: 0
}

console.log(novaTransacao);