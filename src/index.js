const rl = require("node:readline");
const prompt = rl.createInterface({
    input: process.stdin,
    output: process.stdout
});

prompt.question("Digite a primeira nota: ", function(nota1) {
    prompt.question("Digite a segunda nota: ", function(nota2) {
        prompt.question("Digite a terceira nota: ", function(nota3) {
            let n1 = parseFloat(nota1);
            let n2 = parseFloat(nota2);
            let n3 = parseFloat(nota3);

            let media = (n1 + n2 + n3) / 3;

            console.log("Média:", media.toFixed(2));

            if (media >= 6) {
                console.log("Aluno aprovado!");
            } else {
                console.log("Aluno reprovado.");
            }

            prompt.close();
        });
    });
});