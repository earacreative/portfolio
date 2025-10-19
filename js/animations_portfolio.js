function change_logos() {
    var i = 0;
    var element_selected = document.getElementById("logofolio_logo_" + i);
    var element_image_selected = element_selected.querySelector("img");
    element_image_selected.src = "../assets/img/logofolio/logo_" + i + "_blanco.svg";
    document.getElementById("logofolio_logo_" + i).style.background = "#a132e1";
    setInterval(() => {
        for (var j = 0; j < 9; j++) {
            var element = document.getElementById("logofolio_logo_" + j);
            var element_image = element.querySelector("img");
            element_image.src = "../assets/img/logofolio/logo_" + j + ".svg";
            element.style.background = "white";
        }

        element_selected = document.getElementById("logofolio_logo_" + i);
        element_image_selected = element_selected.querySelector("img");
        element_image_selected.src = "../assets/img/logofolio/logo_" + i + "_blanco.svg";
        document.getElementById("logofolio_logo_" + i).style.background = "#a132e1";

        i == 8 ? i = 0 : i++;
    }, 1000);
}


function add_images_social_media() {
    for (var i = 1; i < 5; i++) {
        for (var j = 1; j < 7; j++) {
        
            var original_element = document.getElementById("item_img_" + j + "_" + i);
            if (original_element) {
                
                original_element.style.backgroundImage = "url(../assets/img/social_media_2/Fila_" + j + "_" + i + ".jpg)";
                original_element.style.backgroundSize = "cover";
                original_element.style.backgroundRepeat = "no-repeat";
            }

           
            var copy_element = document.getElementById("item_img_" + j + "_" + i + "_copy");
            if (copy_element) {

                copy_element.style.backgroundImage = "url(../assets/img/social_media_2/Fila_" + j + "_" + i + ".jpg)";
                copy_element.style.backgroundSize = "cover";
                copy_element.style.backgroundRepeat = "no-repeat";
            }
        }
    }
}

function change_merch() {
    var i = 1;
    var name = document.getElementById("merchandising_name");
    var rubro = document.getElementById("merchandising_rubro");
    name.innerHTML = "Royal Movement";
    rubro.innerHTML = "Academia de <br>baile"
    setInterval(() => {
        document.getElementById("merchandising_img").src = "../assets/../assets/img/merch/merch_" + i + ".png";

        switch (i) {
            case 1:
                name.innerHTML = "Royal Movement";
                rubro.innerHTML = "Academia de <br>baile";
                break;
            case 2:
                name.innerHTML = "Yslys Helados";
                rubro.innerHTML = "Heladería";
                break;
            case 3:
                name.innerHTML = "Yslys Helados";
                rubro.innerHTML = "Heladería";
                break;
            case 4:
                name.innerHTML = "Mi Dulce Amor";
                rubro.innerHTML = "Pastelería";
                break;
            default:
                name.innerHTML = "Maraki Agency";
                rubro.innerHTML = "Agencia de <br> Marketing";
                break
        }

        i++;
        if (i == 7) i = 1;
    }, 3000)

}

change_merch();
change_logos();
add_images_social_media();