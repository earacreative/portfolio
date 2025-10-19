var custom_select_buttton = document.querySelector(".custom-select-button");
var custom_select_options = document.querySelector(".custom-select-options");
var custom_select_options_list = custom_select_options.querySelectorAll("div");
var textarea_div = document.querySelector(".textarea-form");
var options_visible = false;
var custom_select_value = document.getElementById("custom_select_value");
var custom_select_img = document.querySelector(".custom-select-img");

custom_select_buttton.onclick = function(){
  options_visible = !options_visible
  changeOptionsVisibility();
}

for (var i = 0 ; i < custom_select_options_list.length; i++){
  custom_select_options_list[i].onclick = function(){
    options_visible = false;
    changeOptionsVisibility();
    custom_select_value.innerText = this.innerText
  }
}




function changeOptionsVisibility(){
  if (options_visible){
    $(".custom-select-options").fadeIn();
    custom_select_options.style.display = "block";
    textarea_div.style.marginTop = "-120px";
    custom_select_img.style.transform = "rotate(0deg)";
  }
  else{
    custom_select_img.style.transform = "rotate(90deg)";
     $(".custom-select-options").fadeOut(500);
     setTimeout(()=>{
      textarea_div.style.marginTop = "0";
      custom_select_options.style.display = "none";
     },400)
  }
}