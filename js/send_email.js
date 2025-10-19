var button_message = document.getElementById("send_message");
var name_form = document.getElementById("form_name");
var service = document.getElementById("custom_select_value");
var message = document.getElementById("form_message");
var span_message = document.getElementById("form_span_message");

button_message.onclick = function () {
    if (name_form.value == "" || service.innerHTML == "Servicio" || message.value == "") {
        span_message.style.color = "red";
        span_message.innerHTML = "Por favor, llena los campos";
        setTimeout(() => {
            span_message.style.color = "transparent";
            span_message.innerHTML = ".";
        }, 3000);
    }
    else {
        var formData = new FormData();
        var formEndpoint = "https://formspree.io/f/mrbadbve";
        formData.append('name', name_form.value);
        formData.append('message', "Servicio: "+service.innerHTML + " \n Mensaje:" + message.value);
        formData.append('_subject', service.innerHTML);

        fetch(formEndpoint, {
            method: 'POST',
            body: formData,
            headers: {
                'Accept': 'application/json'
            }
        })
            .then(response => {
                if (response.ok) {
                    console.log('¡Mensaje anónimo enviado con éxito!');
                    name_form.value = "";
                    service.innerHTML = "Servicio";
                    message.value = "";
                    span_message.style.color = "#3BFF6D";
                    span_message.innerHTML = "¡Gracias por comunicarte conmigo!";
                    setTimeout(() => {
                        span_message.style.color = "transparent";
                        span_message.innerHTML = ".";
                    }, 3000);

                } else {
                    console.error('Hubo un error al enviar el mensaje anónimo.');

                }
            })
            .catch(error => {
                console.error('Error de red:', error);
            });
    }
}
