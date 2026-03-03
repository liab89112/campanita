function openGift(){
    document.getElementById("welcome").style.display = "none";
    document.getElementById("letterSection").classList.remove("hidden");
}

function openLetter(){
    document.querySelector(".envelope").classList.toggle("open");

    document.getElementById("openSound").play();
    document.getElementById("music").volume = 0.7;
    document.getElementById("music").play();

    showMessage();
}


/* ===== TEXTO DE LA CARTA ===== */

const message = `
Mi queridísima Ashley,

Hoy es 03 del 03, y mientras escribo esto, se me escapa un suspiro de pura gratitud. Me detengo a pensar en el mundo antes de ti y, sinceramente, ya no recuerdo cómo se sentía caminar sin tu luz. Dicen que los amigos son la familia que uno elige, pero yo creo que tú eres el milagro que Dios me envió cuando más perdida estaba.

Llevamos dos años juntas. Setecientos treinta días de compartir no solo risas, sino pedazos de nuestras almas. Me pongo a repasar todo lo que hemos pasado... Dios, Ashley, has estado conmigo en mis momentos más oscuros. Cuando el mundo se me caía encima, cuando sentía que ya no tenía fuerzas para dar un paso más, ahí estabas tú. No solo escuchándome, sino sosteniéndome, recogiendo mis pedazos con una ternura que solo alguien con un corazón de oro como el tuyo posee.

Te llamo Vida, porque eso es lo que me diste cuando sentí que la mía se apagaba. Te llamo Tinkerbell, porque entraste en mis tormentas y, sin pedir nada a cambio, disipaste las nubes. Eres mi Tinkerbell personal, no solo por la magia que irradias, sino porque tienes ese don de hacer que lo imposible parezca sencillo, de recordarme que siempre puedo volver a volar si confío en la magia de nuestra amistad.

Me conmueve pensar en la clase de mujer que eres. Eres una persona excelente, un ser humano fuera de serie. En un mundo donde todos corren y nadie se detiene a mirar al otro, tú te quedaste. Te quedaste cuando las cosas se pusieron feas, te quedaste cuando no era fácil ser mi amiga, te quedaste para enseñarme lo que es la lealtad incondicional.

Perdóname si a veces no te digo lo suficiente cuánto te amo. Te amo con una fuerza que me sobrepasa. Te amo por tu paciencia, por tu sabiduría, por la forma en que tus ojos brillan cuando ríes y por la paz que emanas incluso cuando tú misma estás librando tus propias batallas. Gracias por ser mi refugio, mi lugar seguro y mi mayor bendición.

Hoy, en tu cumpleaños, mi único deseo es que sientas una pizca del amor inmenso que nos das a todos. Que la vida sea tan dulce contigo como tú has sido con mis heridas. Que nunca te falte ese fuego interno, porque mientras tú brilles, el mundo será un lugar donde vale la pena estar.

Feliz cumpleaños, mi Luz eterna. Gracias por elegirme cada día.


<div class="versiculo">
    <div class="versiculo-texto">
        Jehová te bendiga, y te guarde; Jehová haga resplandecer su rostro sobre ti, y 
        tenga de ti misericordia; Jehová alce sobre ti su rostro, y ponga en ti paz.
    </div>

    <div class="referencia">— Números 6:24-26</div>
</div>
`;

function showMessage(){
    const container = document.getElementById("typingText");

    if(!container) return;

    container.innerHTML = message
        .replace(/Tinkerbell/g,'<span class="highlight">Tinkerbell</span>')
        .replace(/Ashley/g,'<span class="highlight">Ashley</span>')
        .replace(/Luz/g,'<span class="highlight">Luz</span>');

    document.getElementById("finalMessage")
        .classList.add("showMessage");

    startPetals();
}

function startPetals(){
    setInterval(() => {

        const petal = document.createElement("div");
        petal.innerHTML = "🤎";
        petal.className = "petal";

        petal.style.left = Math.random() * 100 + "vw";
        petal.style.animationDuration = (3 + Math.random() * 3) + "s";

        document.body.appendChild(petal);

        setTimeout(() => petal.remove(), 6000);

    }, 400);
}