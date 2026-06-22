const texts = [
    "Desenvolvedor Front-End",
    "Freelancer",
    "Criador de Sites Modernos"
];

let textIndex = 0;
let charIndex = 0;
let deleting = false;

const typing = document.getElementById("typing");

function type() {

    const current = texts[textIndex];

    if (!deleting) {

        typing.textContent = current.substring(0, charIndex++);

        if (charIndex > current.length) {

            deleting = true;

            setTimeout(type, 1500);

            return;

        }

    } else {

        typing.textContent = current.substring(0, charIndex--);

        if (charIndex < 0) {

            deleting = false;

            textIndex++;

            if (textIndex >= texts.length)
                textIndex = 0;

        }

    }

    setTimeout(type, deleting ? 50 : 100);

}

type();