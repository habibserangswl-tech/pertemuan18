const tombol = document.getElementById("tombol");

tombol.addEventListener("mouseover", function() {

    const x = Math.random() * (window.innerWidth - tombol.offsetWidth);
    const y = Math.random() * (window.innerHeight - tombol.offsetHeight);

    tombol.style.left = x + "px";
    tombol.style.top = y + "px";

});