const chatDisplay = document.getElementById("chatDisplay");
const chatInput = document.getElementById("chatInput");
const sendBtn = document.getElementById("sendBtn");

// Fungsi untuk menambah pesan ke layar chat
function kirimPesan() {
    const pesan = chatInput.value.trim();

    if (pesan === "") return;

    // Tambahkan pesan ke chat display
    chatDisplay.innerHTML += pesan + "<br>";

    // Scroll otomatis ke bawah
    chatDisplay.scrollTop = chatDisplay.scrollHeight;

    // Kosongkan input
    chatInput.value = "";
    chatInput.focus();
}

// Kirim saat tombol ditekan
sendBtn.addEventListener("click", kirimPesan);

// Kirim dengan tombol Enter
chatInput.addEventListener("keypress", function(e){
    if (e.key === "Enter") {
        kirimPesan();
    }
});
