var cubo = document.querySelector('.cube');
var colores = [
    "#7f10bf",
    "#ffd34e",
    "white",
    "#7f10bf",
    "#07040c",
    "#ffd34e",
    "white"
];

var paneles = [
    document.querySelector(".panel-1"),
    document.querySelector(".panel-4"),
    document.querySelector(".panel-5"),
    document.querySelector(".panel-6"),
    document.querySelector(".panel-7"),
    document.querySelector(".panel-3"),
    document.querySelector(".panel-2")
];

var logos = [
    'assets/img/logo_1.png',
    'assets/img/logo_1_negro.png',
    'assets/img/logo_2_morado.png',
    'assets/img/logo_2.png',
    'assets/img/logo_1_negro.png',
    'assets/img/logo_3_morado.png',
    'assets/img/logo_3.png'
]

var franela_img = document.querySelector('.franela-img');
var logo_img = document.querySelector('.logo-img');

var index_colores = 0;
var index_rotacion = 0;
var index_franelas = 1;
var index_logos = 0;

const animationSequence = [
    { rotar_hasta: 0, duracion_rotacion: 0, duracion_cara: 2000, cambio_color: true },
    { rotar_hasta: 90, duracion_rotacion: 500, duracion_cara: 2000, cambio_color: true },
    { rotar_hasta: 90, duracion_rotacion: 500, duracion_cara: 2000, cambio_color: true },
    { rotar_hasta: 90, duracion_rotacion: 500, duracion_cara: 500, cambio_color: true },
    { rotar_hasta: 90, duracion_rotacion: 0, duracion_cara: 0, cambio_color: false }
];

function updatePanelColorsBasedOnSequence() {
    if (index_colores == 7) index_colores = 0;
    if (index_franelas == 4) index_franelas = 1;
    if (index_logos == 7) index_logos = 0;
    const numColors = colores.length;
    paneles[0].style.background = colores[index_colores];
    paneles[0].style.color = colores[index_colores] == "white" ? colores[0] : colores[index_colores] == "#ffd34e" ? "black" : "white";
    paneles[1].style.background = colores[(index_colores + 1) % numColors];
    paneles[2].style.background = colores[(index_colores + 2) % numColors];
    paneles[3].style.background = colores[(index_colores + 3) % numColors];
    paneles[4].style.background = colores[(index_colores + 4) % numColors];
    paneles[5].style.background = colores[(index_colores + 5) % numColors];
    paneles[6].style.background = colores[(index_colores + 6) % numColors];
    animationSequence[0].cambio_color = false;

    franela_img.src = "assets/img/franela_home_" + index_franelas + ".png";
    logo_img.src = logos[index_logos];
    logos[index_logos] == 'assets/img/logo_1.png' || logos[index_logos] == 'assets/img/logo_1_negro.png' || logos[index_logos] == 'assets/img/logo_1_morado.png' ? logo_img.style.marginTop = "70px" : logo_img.style.marginTop = "50   px";


    index_colores++;
    index_franelas++;
    index_logos++;

}

function animateCubeAndPanels() {
    let step = 0;

    function executeStep() {
        const currentEvent = animationSequence[step];
        index_rotacion += currentEvent.rotar_hasta;
        cubo.style.transition = `transform ${currentEvent.duracion_rotacion / 1000}s ease-in-out`;
        cubo.style.transform = `translateZ(-50px) rotateX(${index_rotacion}deg)`;
        if (currentEvent.cambio_color) {
            updatePanelColorsBasedOnSequence();
        }
        step++;
        const totalStepDuration = currentEvent.duracion_rotacion + currentEvent.duracion_cara;

        if (step >= animationSequence.length) step = 0;
        setTimeout(executeStep, totalStepDuration);
    }

    document.addEventListener('DOMContentLoaded', () => {
        executeStep();
    });
}


function animate_testimonios() {
    var contents = [
        {
            "card_img": 'url("assets/img/testimonio_1.png")',
            "card_title": "Camila Rodríguez",
            "card_content": " “El logo y los flyers diseñados por Eara Creative transmiten justo lo que quería: claridad, profesionalismo y estilo. Su enfoque creativo y atención al detalle hicieron toda la diferencia.”"
        },
        {
            "card_img": 'url("assets/img/testimonio_2.png")',
            "card_title": "Eleazar Hernandez <br> <span>Royal Movement</span>",
            "card_content": "   “El rediseño de nuestra marca y redes sociales superó todas nuestras expectativas. Eara Creative capturó nuestra esencia y la transformó en una identidad visual poderosa y atractiva.¡Increíble trabajo!”"
        },
        {
            "card_img": 'url("assets/img/testimonio_3.png")',
            "card_title": "William Sangroni <br> <span>Mi dulce amor</span>",
            "card_content": "  “El logo y los flyers diseñados por Eara Creative transmiten justo lo que quería: claridad, profesionalismo y estilo. Su enfoque creativo y atención al detalle hicieron toda la diferencia.”"
        }
    ]

    var i = 0;

    setInterval(()=>{
        document.querySelector(".img-1").style.backgroundImage = contents[i]["card_img"];
        document.querySelector(".img-2").style.backgroundImage = contents[i == 0 ? 1 : i == 1 ? 2 : 0]["card_img"];
        document.querySelector(".img-3").style.backgroundImage = contents[i == 0 ? 2 : i == 1 ? 0 : 1]["card_img"];
        document.querySelector(".title-1").innerHTML= contents[i]["card_title"];
        document.querySelector(".title-2").innerHTML= contents[i == 0 ? 1 : i == 1 ? 2 : 0]["card_title"];
        document.querySelector(".title-3").innerHTML= contents[i == 0 ? 2 : i == 1 ? 0 : 1]["card_title"];
        document.querySelector(".content-1").innerHTML= contents[i]["card_content"];
        document.querySelector(".content-2").innerHTML= contents[i == 0 ? 1 : i == 1 ? 2 : 0]["card_content"];
        document.querySelector(".content-2").innerHTML= i == 2? "<br>" + document.querySelector(".content-2").innerHTML : document.querySelector(".content-2").innerHTML;
        document.querySelector(".content-3").innerHTML= contents[i == 0 ? 2 : i == 1 ? 0 : 1]["card_content"];


        i++;
        if(i == 3) i = 0;
    },4000);
}


animate_testimonios();
animateCubeAndPanels();