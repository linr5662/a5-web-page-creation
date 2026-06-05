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

const sakuraSection = document.getElementById("sakura");

sakuraSection.addEventListener("click", function(event) {

    for (let i = 0; i < 20; i++) {

        let petal = document.createElement("div");

        petal.classList.add("petal");

        petal.style.left =
        (event.clientX + (Math.random() - 0.5) * window.innerWidth * 0.6) + "px";

        petal.style.top =
        (event.clientY + (Math.random() - 0.5) * 100) + "px";

        document
            .getElementById("petals-container")
            .appendChild(petal);

        setTimeout(() => {
            petal.remove();
        }, 4000);
    }
});