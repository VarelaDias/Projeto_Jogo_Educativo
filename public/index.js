var iniciar = document.getElementById('Iniciar');

function Click()
{
    iniciar.style.backgroundColor = 'rgba(63, 71, 63, 0.75)';
    window.location.href = "/tela_de_Jogo.html";

}
function mouseEnter() {
    iniciar.style.backgroundColor = "rgba(204, 201, 201, 0.86)";      
    //window.location.href = "home/tela_de_Inicio.html";
}
function mouseLeave() {
    iniciar.style.backgroundColor = "rgba(255, 255, 255, 0.747)";
}
iniciar.addEventListener('click', Click)
iniciar.addEventListener('mouseenter', mouseEnter);
iniciar.addEventListener('mouseleave', mouseLeave);