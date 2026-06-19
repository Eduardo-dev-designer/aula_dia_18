let aluno1 = "João";
let aluno2 = "Maria";
let aluno3 = "Pedro";

let aluno1_nota1 = 7.5;
let aluno2_nota1 = 9.0;
let aluno3_nota1 = 6.9;

let aluno1_nota2 = 8.0;
let aluno2_nota2 = 7.5;
let aluno3_nota2 = 8.5;

console.log("aluno nota1 :"+aluno1_nota1);
console.log("aluno nota1 :"+aluno2_nota1);
console.log("aluno nota1: "+aluno3_nota1);

console.log("aluno nota2: "+aluno1_nota2);
console.log("aluno nota2: "+aluno2_nota2);
console.log("aluno nota2: "+aluno3_nota2);


let media = 7;

console.log(media);



resultado = (aluno1_nota1 + aluno1_nota2) / 2;
console.log("A média do aluno " + aluno1 + " é: " + resultado);

resultado = (aluno2_nota1 + aluno2_nota2) / 2;
console.log("A média do aluno " + aluno2 + " é: " + resultado); 

resultado = (aluno3_nota1 + aluno3_nota2) / 2;
console.log("A média do aluno " + aluno3 + " é: " + resultado); 

let resultado_aluno1 = (aluno1_nota1 + aluno1_nota2) >= media;
let resultado_aluno2 = (aluno2_nota1 + aluno2_nota2) >= media;
let resultado_aluno3 = (aluno3_nota1 + aluno3_nota2) >= media;
