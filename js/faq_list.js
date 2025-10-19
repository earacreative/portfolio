var faq_buttons = document.querySelectorAll(".faq-question-button");
var faq_answers = document.querySelectorAll(".faq-answer");

for (var i = 0; i < faq_buttons.length; i++) {
    faq_buttons[i].onclick = function () {
        openCloseFaq(this)
    }
}


function openCloseFaq(index) {
    var faq_position = Array.from(faq_buttons).indexOf(index);
    for (var i = 0; i < faq_buttons.length; i++) {
        if (index != faq_buttons[i]) { 
            faq_buttons[i].querySelector(".faq-question-img").style.transform = "rotate(0deg)" ;
            faq_answers[i].style.display = "none";
        }

    }

    if (index.querySelector(".faq-question-img").style.transform == "rotate(90deg)") {
        index.querySelector(".faq-question-img").style.transform = "rotate(0deg)";
        faq_answers[faq_position].style.display = "none";
    }
    else {
        index.querySelector(".faq-question-img").style.transform = "rotate(90deg)";
        faq_answers[faq_position].style.display = "block";
    }
}