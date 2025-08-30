const readline = require("node:readline");

const prompt = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

let notas = [];

function perguntarNota() {
    prompt.question("Digite uma nota (ou pressione ENTER para finalizar): ", function(input) {
        if (input.trim() === "") {
            if (notas.length === 0) {
                console.log("Nenhuma nota foi inserida.");
            } else {
                const soma = notas.reduce((total, n) => total + n, 0);
                const media = soma / notas.length;
                console.log(`\nMédia: ${media.toFixed(2)}`);
                console.log(media >= 6 ? "Aluno aprovado!" : "Aluno reprovado.");
            }
            prompt.close();
            return;
        }

        const nota = parseFloat(input);

        if (isNaN(nota) || nota < 0 || nota > 10) {
            console.log("❌ Nota inválida! Digite um número entre 0 e 10.\n");
            perguntarNota();
        } else {
            notas.push(nota);
            perguntarNota();
        }
    });
}

console.log("=== Sistema de Notas ===");
perguntarNota();