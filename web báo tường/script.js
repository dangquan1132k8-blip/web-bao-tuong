/* LOADING */
window.onload = () => document.getElementById("loader").style.display = "none";

/* SCROLL BAR */
window.onscroll = () => {
    let win = document.documentElement.scrollTop;
    let h = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    document.getElementById("progress").style.width = (win / h) * 100 + "%";
    document.getElementById("topBtn").style.display = win > 300 ? "block" : "none";
};

/* TOP BUTTON */
function topPage() {
    window.scrollTo({ top: 0, behavior: "smooth" });
}

/* DARK MODE */
function toggleDark() {
    document.body.classList.toggle("dark");
}

/* COMMENTS */
const list = document.getElementById("list");

function time() {
    return new Date().toLocaleString();
}

function save() {
    localStorage.setItem("comments", list.innerHTML);
}

function load() {
    list.innerHTML = localStorage.getItem("comments") || "";
}
load();

function addComment() {
    let name = document.getElementById("name").value;
    let text = document.getElementById("text").value;

    if (!name || !text) return alert("Nhập đủ");

    let div = document.createElement("div");
    div.className = "comment";

    div.innerHTML = `
<img src="https://i.pravatar.cc/45?u=${name}">
<div class="box">
<div class="name">${name}</div>
<div>${time()}</div>
<div>${text}</div>
<div class="actions">
<span onclick="like(this)">❤️0</span>
<span onclick="this.closest('.comment').remove();save()">🗑</span>
</div>
</div>
`;

    list.prepend(div);
    save();

    document.getElementById("name").value = "";
    document.getElementById("text").value = "";
}

function like(e) {
    let n = parseInt(e.innerText.replace("❤️", ""));
    e.innerText = "❤️" + (n + 1);
    save();
}


/* =========================
   ZOOM IMAGE PRO SYSTEM
   ========================= */

const zoomOverlay = document.createElement("div");
zoomOverlay.id = "zoomOverlay";

zoomOverlay.innerHTML = `<img id="zoomImg">`;

document.body.appendChild(zoomOverlay);

const zoomImg = document.getElementById("zoomImg");

/* click ảnh */
document.querySelectorAll(".gallery img").forEach(img => {
    img.addEventListener("click", () => {
        zoomOverlay.style.display = "flex";
        zoomImg.src = img.src;
        setTimeout(() => zoomOverlay.classList.add("show"), 10);
    });
});

/* click nền đóng */
zoomOverlay.onclick = () => {
    zoomOverlay.classList.remove("show");
    setTimeout(() => zoomOverlay.style.display = "none", 300);
};

/* ESC đóng */
document.addEventListener("keydown", e => {
    if (e.key === "Escape") {
        zoomOverlay.classList.remove("show");
        setTimeout(() => zoomOverlay.style.display = "none", 300);
    }
});

/* preload ảnh */
document.querySelectorAll(".gallery img").forEach(img => {
    let i = new Image();
    i.src = img.src;
});