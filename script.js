const words = ["Web Developer😎", "Networking Student😎", "System Builder😎",];
let i = 0;
let j = 0;
let currentWord = "";
let isDeleting = false;
const typing = document.getElementById("typing");

function type() {
    currentWord = words[i];
    if (!isDeleting) {
        typing.textContent = currentWord.slice(0, ++j);
        if (j === currentWord.length) isDeleting = true;
    } else {
        typing.textContent = currentWord.slice(0, --j);
        if (j === 0) {
            isDeleting = false;
            i = (i + 1) % words.length;
        }
    }
    setTimeout(type, 150);
}
type();


document.getElementById("darkToggle").onclick = function() {
    document.body.classList.toggle("light");
    if(document.body.classList.contains("light")){
        document.body.style.background = "#f5f5f5";
        document.body.style.color = "black";
    } else {
        document.body.style.background = "#111";
        document.body.style.color = "white";
    }
};