const dicaCont = document.querySelectorAll('.dica');

const dicas =
    ["Espada verde necessária para fazer a Night´s Edge",
        "Boss final do Terraria",
        "Primeiro NPC",
        "Quantidade de Tiers de minério",
        "Nome da fase Inicial"
    ];

const palavras = [
    "espada de grama",
    "moon lord",
    "guia",
    "4",
    "pre hard"
];

for (let i = 0; i < dicas.length; i++) {
    dicaCont[i].textContent = dicas[i];
}

function quiz() {
    let contador = 0
    alert('🚨 Vamos começar o quiz!!!')

    for (let i = 0; i < dicas.length; i++) {
        let acertou = false;

        while (!acertou) {
            let questao = prompt(dicas[i]);   

             if (questao.toLowerCase() === palavras[i].toLowerCase()) {
                alert('Acertou!');
                acertou = true;
            }
            else {
                alert('Errou');
                contador++;
                if (contador >= 3) {
                    acertou = true;
                    contador = 0;
                }             
            }

        }
        
       
        // 
        // if (questao == palavras[i]){
        //     alert('certo');
        // }
        // else {
        //     alert('Errado');
        //     prompt(dicas[i])
        // }
    }
}