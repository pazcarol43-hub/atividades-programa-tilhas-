// 1. Condicionais e cálculo simples
function verificarSaldo(saldoAtual, gasto) {
  const saldoRestante = saldoAtual - gasto;
  if (saldoRestante >= 0) {
    return `Saldo disponível após o gasto: R$ ${saldoRestante.toFixed(2)}`;
  }
  return `Atenção: gasto excede o saldo em R$ ${Math.abs(saldoRestante).toFixed(2)}`;
}

// 2. Arrays e laços de repetição
function listarTarefas(tarefas) {
  for (let i = 0; i < tarefas.length; i++) {
    console.log(`${i + 1}. ${tarefas[i]}`);
  }
}

console.log(verificarSaldo(250, 85.5));
listarTarefas(["Atualizar portfólio", "Revisar README do GitHub", "Enviar links do desafio"]);
