let saldo: number = 3000;

alert("Testando compilação do TS")
const elementoSaldo = document.querySelector(".saldo-valor .valor") as HTMLElement;
const elementoAcesso = document.querySelector(".block-saldo time") as HTMLElement;

if (elementoSaldo != null) {
    elementoSaldo.textContent = saldo.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

if (elementoAcesso != null) {
    const dataAcesso = new Date();
    elementoAcesso.textContent = dataAcesso.toLocaleString("pt-BR", { 
        weekday: "long",
        day: "2-digit",
        month: "2-digit",
        year: "numeric"
    });
}