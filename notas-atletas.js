class calcularMedia {
    constructor(atletas) {
        this.atletas = atletas;
    }

    ordenarDados() {
        this.atletas.forEach(function(atleta){
            atleta.notas.sort(function(a, b){
                return a - b;
            });
        });
        console.log(this.atletas);
    }

    retiraMaiorMenorNota() {
        let notasAtletas = [];
        this.atletas.forEach(function(atleta){
            notasAtletas.push(atleta.notas.slice(1, 4))
        });
        return notasAtletas;
    }

    calcularMedia(notasAtletas) {
        let medias = [];
        let numeroDeNotas = 0;
        let somaDasNotas = 0;
        notasAtletas.forEach(function(notas){
            numeroDeNotas = notas.length;
            somaDasNotas = notas.reduce(function(total, atual){
                return total + atual;
            }, 0);
            medias.push(somaDasNotas/numeroDeNotas)
        });
        return medias;
    }

    mostrarResultados(medias) {
        for (let i = 0; i < this.atletas.length; i++) {
            console.log(
                `Atleta: ${this.atletas[i].nome}
                 Notas Obtidas: ${this.atletas[i].notas}
                 Média Válida: ${medias[i]}`
            );   
        }
    }
}

let atletas = [
    {
        nome: "Cesar Abascal",
        notas: [10, 9.34, 8.42, 10, 7.88]
    },
    {
        nome: "Fernando Puntel",
        notas:  [8, 10, 10, 7, 9.33]
    },
    {
        nome: "Daiane Jelinsky",
        notas: [7, 10, 9.5, 9.5, 8]
    },
    {
        nome: "Bruno Castro",
        notas: [10, 10, 10, 9, 9.5]
    }
];

let calculaMedias = new calcularMedia(atletas);
calculaMedias.ordenarDados();
let notas = calculaMedias.retiraMaiorMenorNota();
let medias = calculaMedias.calcularMedia(notas);
calculaMedias.mostrarResultados(medias);