/*defini como constante pois em nenhum momento o usuario muda o valor da hora de executar o codigo
se caso houver atualização nesse codigo, verei se será necessario alterar */

const numeroVitorias = 10001
const numeroDerrotas = 0
const nivel = ["Ferro", "Bronze", "Prata", "Ouro", "Diamante", "Lendário", "Imortal"]
let saldoVitorias = calcularSaldo(numeroVitorias, numeroDerrotas)
let rank = rankeamento(saldoVitorias) 

/*usei interpolação de strings, achei bem mais pratio na hora de escrever o codigo */

console.log(`O Herói tem de saldo ${saldoVitorias} está no nivel de ${nivel[rank]}`)

/* função para calcular o saldo entre vitorias e derrotas, passei como paramentro 0 se caso o usuario
nao informe um dos valores na hora de chamar a função */

function calcularSaldo (vitoria = 0, derrota = 0){
	return vitoria - derrota
}

/*utilizei switch case para praticar a estrutura, coloquei em uma função retornando sempre o valor
que será usado no vetor com os nomes do niveis do rank*/

function rankeamento (saldo){
	switch (true){
    	case (saldo < 10):
        	return 0
            break
        case (saldo > 10) && (saldo <= 20):
        	return 1
            break
        case (saldo > 20) && (saldo <= 50):
        	return 2
            break
        case (saldo > 50) && (saldo <= 80):
        	return 3
            break
        case (saldo > 80) && (saldo <= 90):
        	return 4
            break   
        case (saldo > 90) && (saldo <= 100):
        	return 5
            break
        default:
        	return 6
            break
    }
}