const text =
"Sushi is one of the most famous Japanese dishes and is enjoyed around the world. You may not like raw fish, but fresh raw fish tastes sweet in your mouth.";

let i = 0;

function typeWriter() {
    if (i < text.length) {
        document.getElementById("sushi-text").innerHTML += text.charAt(i);
        i++;
        setTimeout(typeWriter, 80);
    }
}

typeWriter();