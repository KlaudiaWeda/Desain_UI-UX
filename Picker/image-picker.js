const select = document.getElementById("imageSelect");
const preview = document.getElementById("preview");

select.addEventListener("change", function () {
    const file = this.value;

    if (file === "") {
        preview.src = "";
        return;
    }

    preview.src = file;

    
    setTimeout(() => {
        alert("Ini gambar " + file);
    }, 200); 
});
