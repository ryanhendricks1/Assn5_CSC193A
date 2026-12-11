function embiggen(){
    document.getElementById("textbox").style.fontSize = "24pt";
}


function stylize(){
    const textbox = document.getElementById("textbox");
    if(document.getElementById("fancy").checked){
        textbox.style.fontWeight = "bold";
        textbox.style.color = "blue";
        textbox.style.textDecoration = "underline";
    }
    else{
        textbox.style.fontWeight = "normal";
        textbox.style.color = "black";
        textbox.style.textDecoration = "none";
    }
}

function moo(){
    document.getElementById("textbox").value = document.getElementById("textbox").value.toUpperCase();
    var parts = document.getElementById("textbox").value.split(".");
    var str = parts.join("-Moo.");
    document.getElementById("textbox").value = str;
}