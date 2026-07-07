function navegar(pagina){
    document.querySelectorAll('section').forEach(sec => sec.classList.remove('active'))
    const sec = document.getElementById(pagina)
    if (sec) sec.classList.add('active')
}

function sortear(min,max){
    return  Math.floor(Math.random() * (max - min) + min)
}

// Questão 1

let btn_gerar = document.getElementById('btn_gerar')
let ResQuestao1 = document.getElementById('ResQuestao1')


let baixo = []
let medio = []
let alto = []

function gerarValores(num){
    for(let i = 0;i < 40;i++){
        num.push(sortear(1,300))
    }
}


btn_gerar.addEventListener('click', (e) => {
    e.preventDefault()
    
    const num = []
    gerarValores(num)

    baixo = num.filter(n => n <= 90)
    medio = num.filter(n => n >= 91 && n <= 190)
    alto = num.filter(n => n >= 191)

    ResQuestao1.innerHTML = ''
    ResQuestao1.innerHTML += ` Baixo : ${baixo} <br>`
    ResQuestao1.innerHTML += ` Médio : ${medio} <br>`
    ResQuestao1.innerHTML += ` Alto : ${alto} <br>`


})

// Questão 2

