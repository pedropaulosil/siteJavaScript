function escuro() {
    window.document.body.style.background = "black"
}
function claro() {
    window.document.body.style.background = "cadetblue"
}
function sair() {
    var resposta = window.confirm ("Você deseja continuar?")
if(resposta == true){
    window.Location.href = "sair.html"
    }
    else{ alert("Você continua na pagina.")
    }
}
function calcular(){
var n1 = parseFloat(document.getElementById('num1').value)
var n2 = parseFloat(document.getElementById('num2').value)
var n3 = parseFloat(document.getElementById('num3').value)
var n4 = parseFloat(document.getElementById('num4').value)
var media = (n1+n2+n3+n4)/4

if (media >=7){
    document.getElementById('resultado').innerHTML = "Aprovado, com a nota: " + media
} 
else if (media <=5){
    document.getElementById('resultado').innerHTML = "Reprovado, com a nota: " + media
} 
else {
    document.getElementById('resultado').innerHTML = "Recuperação, com a nota " + media
    }
} 