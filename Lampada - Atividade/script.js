
var lampada = document.getElementById("lamp");
var lampadaSrc = lampada.src;
var lampadaAlt = lampada.alt;

lampada.addEventListener("click", function(){
    if(lampada.src === lampadaSrc){
        lampada.src = "assets/lamp_on.png";
        lampada.alt = "Lâmpada acesa"
        document.body.style.background = ("radial-gradient(circle, white 8%, yellow 100%)");
    }else{
        lampada.src = "assets/lamp_off.png";
        lampada.alt = "Lâmpada apagada"
        document.body.style.background = ("radial-gradient(circle, white 8%, black 100%)");

    }
})
