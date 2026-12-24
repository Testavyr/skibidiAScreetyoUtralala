// === BACKSOUND MUSIK (AUTOPLAY + SENTUHAN/KLIK PERTAMA) ===
const bgMusic = document.getElementById("bg-music");
let musicStarted = false;

function tryPlayMusic() {
    if (musicStarted) return;
    bgMusic.play().then(() => {
        musicStarted = true;
    }).catch(() => {
        console.log("Menunggu interaksi pertama pengguna untuk memutar musik...");
    });
}

// 1. Coba putar langsung begitu halaman selesai dimuat
window.addEventListener("load", tryPlayMusic);

// 2. Cadangan: putar saat pengunjung menyentuh/klik di mana saja pada layar
document.addEventListener("click", tryPlayMusic, { once: true });
document.addEventListener("touchstart", tryPlayMusic, { once: true });

// Fungsi untuk tombol Masuk di Layar 1
function startExperience(nextScreen) {
    tryPlayMusic();
    goToScreen(nextScreen);
}

// === COUNTDOWN & KUNCI WAKTU ===
const targetDate = new Date("December 25, 2026 00:00:00").getTime();

function updateCountdown() {
    const now = new Date().getTime();
    const distance = targetDate - now;

    if (distance <= 0) {
        clearInterval(countdownInterval);
        document.getElementById("days").innerText = "00";
        document.getElementById("hours").innerText = "00";
        document.getElementById("minutes").innerText = "00";
        document.getElementById("seconds").innerText = "00";
        
        // Tampilkan pesan & tombol Masuk karena waktunya sudah habis
        document.getElementById("wait-text").innerHTML = "Waktunya Sudah Tiba! 🎉";
        document.getElementById("btn-enter").style.display = "inline-block";
        return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    document.getElementById("days").innerText = String(days).padStart(2, '0');
    document.getElementById("hours").innerText = String(hours).padStart(2, '0');
    document.getElementById("minutes").innerText = String(minutes).padStart(2, '0');
    document.getElementById("seconds").innerText = String(seconds).padStart(2, '0');
}

const countdownInterval = setInterval(updateCountdown, 1000);
updateCountdown(); // Langsung jalankan saat halaman dibuka

// === PINDAH LAYAR ===
function goToScreen(screenId) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.getElementById(screenId).classList.add('active');
}

// === LAYAR 2: VALIDASI 6 DIGIT ANGKA ===
function checkCode(selectedCode) {
    const errorMsg = document.getElementById("error-msg");
    if (selectedCode === "251203") {
        errorMsg.innerText = "";
        goToScreen('screen-3');
    } else {
        errorMsg.innerText = "Angka salah! Silakan ulangi pilih nomor yang benar.";
    }
}

// === TEATER 1: GALERI FOTO FILM ROLL OTOMATIS (66 FOTO) ===
const totalPhotos = 66; 
const photos = [];

for (let i = 1; i <= totalPhotos; i++) {
    photos.push({
        src: `assets/foto (${i}).jpg`,
        caption: `Kenangan ${i} / ${totalPhotos}`
    });
}

let currentPhotoIndex = 0;

function changePhoto(direction) {
    const imgEl = document.getElementById("gallery-img");
    const capEl = document.getElementById("gallery-caption");

    imgEl.classList.add("rolling");
    setTimeout(() => {
        currentPhotoIndex = (currentPhotoIndex + direction + photos.length) % photos.length;
        imgEl.src = photos[currentPhotoIndex].src;
        capEl.innerText = photos[currentPhotoIndex].caption;
        imgEl.classList.remove("rolling");
    }, 300);
}

// === TEATER 2: PESAN ===
const messages = {
    1: "A Beautiful Beginning\n\nCantik, terima kasih sudah hadir dan menjadi bagian indah dalam hidupku. Terima kasih untuk setiap tawa, cerita, hal-hal sederhana, dan kenangan yang sudah kita lewati bersama. Aku mungkin nggak selalu pandai mengungkapkannya, tapi aku benar-benar bersyukur punya kamu. ❤️",
    2: "Doa buat kamu\n\nDoa terbaik untukmu di usia baru ini: semoga selalu diberikan kesehatan, rezeki yang lancar, dan kebahagiaan yang tak pernah habis.",
    3: "Aku bangga\n\nAku bangga sekali padamu! Kamu sudah bertahan dan berkembang sejauh ini. Teruslah bersinar dan kejar semua mimpimu."
};

function showMessage(sceneNumber) {
    document.getElementById("pesan-text").innerText = messages[sceneNumber];
}

// === TEATER 3: TIUP LILIN & PARTY POPPER ===
function blowCandles() {
    document.querySelectorAll(".flame").forEach(f => f.classList.add("off"));
    document.querySelectorAll(".smoke").forEach(s => s.classList.add("active"));
    document.getElementById("blow-btn").style.display = "none";
    document.getElementById("wish-text").innerText = "Yeay! Selamat Ulang Tahun Vinny Aulia! 🎉";
    launchConfetti();
}

function launchConfetti() {
    const canvas = document.getElementById("confetti-canvas");
    const ctx = canvas.getContext("2d");
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const pieces = [];
    const colors = ["#f3cf7a", "#ff4d6d", "#00f5d4", "#fee440", "#9b5de5", "#ffffff"];

    for (let i = 0; i < 150; i++) {
        pieces.push({
            x: canvas.width / 2,
            y: canvas.height / 2,
            w: Math.random() * 10 + 5,
            h: Math.random() * 6 + 4,
            color: colors[Math.floor(Math.random() * colors.length)],
            vx: (Math.random() - 0.5) * 16,
            vy: (Math.random() - 0.8) * 16,
            gravity: 0.35,
            rotation: Math.random() * 360,
            rotSpeed: (Math.random() - 0.5) * 10
        });
    }

    let frame = 0;
    function update() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        pieces.forEach(p => {
            p.x += p.vx;
            p.y += p.vy;
            p.vy += p.gravity;
            p.rotation += p.rotSpeed;

            ctx.save();
            ctx.translate(p.x, p.y);
            ctx.rotate(p.rotation * Math.PI / 180);
            ctx.fillStyle = p.color;
            ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
            ctx.restore();
        });
        frame++;
        if (frame < 160) {
            requestAnimationFrame(update);
        } else {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
        }
    }
    update();
}

// === TEATER 4: VIDEO (PAUSE & RESUME BACKSOUND) ===
function openTeater4() {
    bgMusic.pause();
    goToScreen('teater-4');
}

function closeTeater4() {
    const video = document.getElementById("my-video");
    video.pause();
    bgMusic.play().then(() => {
        musicStarted = true;
    }).catch(e => console.log("Gagal melanjutkan musik"));
    goToScreen('screen-4');
}