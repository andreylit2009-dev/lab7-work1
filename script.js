document.addEventListener("DOMContentLoaded", function() {

    const navToggle = document.getElementById("nav-toggle");
    const menus = document.querySelectorAll(".menu");

    navToggle.addEventListener("click", function() {
        for (let i = 0; i < menus.length; i++) {
            if (menus[i].style.display === "flex") {
                menus[i].style.display = "";
            } else {
                menus[i].style.display = "flex";
            }
        }
    });

    const searchForm = document.getElementById("searchform");
    const searchInput = document.getElementById("search-input");
    const infoBlocks = document.querySelectorAll(".info-block");

    searchForm.addEventListener("submit", function(event) {
        event.preventDefault();

        let query = searchInput.value.toLowerCase().trim();

        for (let i = 0; i < infoBlocks.length; i++) {
            let blockText = infoBlocks[i].textContent.toLowerCase();

            if (query !== "" && blockText.includes(query)) {
                infoBlocks[i].style.backgroundColor = "#f7e6e8";
            } else {
                infoBlocks[i].style.backgroundColor = "transparent";
            }
        }
    });

    const bookingForm = document.getElementById("booking-form");
    const clientPhone = document.getElementById("client-phone");

    bookingForm.addEventListener("submit", function(event) {
        event.preventDefault();

        let phone = clientPhone.value;
        alert("Спасибо! Заявка для номера " + phone + " принята. Мы скоро свяжемся с вами.");
        
        clientPhone.value = "";
    });

});
