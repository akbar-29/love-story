// ---------- HANDLING EFEK SCROLL REVEAL (MUNCUL HALUS) ----------
function handleScrollReveal() {
  const reveals = document.querySelectorAll('.reveal');
  const windowHeight = window.innerHeight;

  reveals.forEach(element => {
    const elementTop = element.getBoundingClientRect().top;
    const elementVisible = 120;

    if (elementTop < windowHeight - elementVisible) {
      element.classList.add('active');
    }
  });
}

window.addEventListener('scroll', handleScrollReveal);

// ---------- INTEGRASI YOUTUBE AUDIO PLAYER (Beautiful in White) ----------
let player;
let isPlayerReady = false; // Flag untuk memastikan player siap digunakan

function onYouTubeIframeAPIReady() {
  player = new YT.Player('youtubePlayer', {
    height: '0',
    width: '0',
    videoId: 'd7I1pGMKIlo',
    playerVars: {
      'autoplay': 0,
      'loop': 1,
      'playlist': 'd7I1pGMKIlo'
    },
    events: {
      'onReady': onPlayerReady
    }
  });
}

function onPlayerReady(event) {
  console.log("Audio YouTube (Beautiful in White) siap.");
  isPlayerReady = true;
}

const tag = document.createElement('script');
tag.src = "https://www.youtube.com/iframe_api";
const firstScriptTag = document.getElementsByTagName('script')[0];
firstScriptTag.parentNode.insertBefore(tag, firstScriptTag);


// ---------- OTOMATIS JALANKAN VIDEO PEMBUKA DI AWAL BANGET ----------
function playIntroVideoOnLoad() {
  const videoOverlay = document.getElementById('videoOverlay');
  const introVideo = document.getElementById('introVideo');

  if (videoOverlay && introVideo) {
    videoOverlay.style.display = 'flex';
    videoOverlay.classList.add('show-video');
    introVideo.muted = false;

    introVideo.play().catch(error => {
      console.log("Autoplay video diblokir browser, menunggu interaksi pertama:", error);
      // Fallback: klik di mana saja di layar untuk mulai jika diblokir browser
      document.body.addEventListener('click', () => {
        introVideo.play();
      }, { once: true });
    });

    introVideo.onended = function() {
      skipVideo();
    };
  }
}

function skipVideo() {
  const videoOverlay = document.getElementById('videoOverlay');
  const introVideo = document.getElementById('introVideo');
  
  if (introVideo) introVideo.pause();
  
  if (videoOverlay) {
    videoOverlay.classList.remove('show-video');
    
    setTimeout(() => {
      if (!videoOverlay.classList.contains('show-video')) {
        videoOverlay.style.display = 'none';
      }
      initiateContent();
    }, 500);
  } else {
    initiateContent();
  }
}

// Inisialisasi Konten Utama Setelah Video Selesai / Skip
function initiateContent() {
  buildGallery();
  startCountdown();

  // Putar musik romantis dari YouTube setelah video pembuka hilang (aman dari error)
  if (isPlayerReady && player && typeof player.playVideo === 'function') {
    player.playVideo();
    player.unMute();
    const musicBtn = document.getElementById('musicToggle');
    if (musicBtn) musicBtn.classList.add('visible');
  }
}


// ---------- CONTROLL MUSIC PLAYER (MUTE/UNMUTE YOUTUBE) ----------
function toggleMusic() {
  const btn = document.getElementById('musicToggle');
  
  if (player && typeof player.isMuted === 'function') {
    if (player.isMuted()) {
      player.unMute();
      player.playVideo(); 
      btn.textContent = "🎵 Mute";
    } else {
      player.mute();
      btn.textContent = "🔇 Unmute";
    }
  }
}

// ---------- MEMORY GALLERY DATA (Polaroid) ----------
const memories = [
  {
    img: "images/foto1.jpeg",
    story: "“Hari di mana langkah kita berjalan bersama untuk pertama kalinya, dan tanpa sadar, hatiku memilih untuk tinggal selamanya bersamamu.”"
  },
  {
    img: "images/foto2.jpeg",
    story: "“Setiap senyummu adalah alasan kenapa aku selalu ingin pulang, karena bagiku rumah bukanlah tempat, melainkan dirimu.”"
  },
  {
    img: "images/foto3.jpeg",
    story: "“Bersamamu, aku belajar bahwa cinta bukan tentang satu momen, tetapi tentang memilih jatuh cinta pada orang yang sama setiap harinya.”"
  },
  {
    img: "images/foto4.jpeg",
    story: "“Kadang aku masih tidak percaya, dari sekian banyak manusia di dunia ini, aku bisa dipertemukan dengan seseorang seindah dirimu.”"
  },
  {
    img: "images/foto6.jpeg",
    story: "“Terima kasih sudah hadir dalam hidupku. Kehadiranmu mengubah hari-hari biasa menjadi kenangan yang selalu ingin aku ulang.”"
  },
  {
    img: "images/foto5.jpeg",
    story: "“Jika suatu hari nanti aku ditanya apa hal terbaik yang pernah terjadi dalam hidupku, maka jawabannya akan selalu sama: bertemu dan mencintaimu.” ❤️"
  },
];

let galleryBuilt = false;
function buildGallery() {
  if (galleryBuilt) return;
  const grid = document.getElementById('polaroidGrid');
  if (!grid) return;

  memories.forEach(m => {
    const card = document.createElement('div');
    card.className = 'polaroid';
    card.innerHTML = `
      <div class="polaroid-inner">
        <div class="polaroid-front"><img src="${m.img}" alt="kenangan"></div>
        <div class="polaroid-back"><p>${m.story}</p></div>
      </div>`;
    
    card.addEventListener('click', () => {
      card.classList.toggle('flipped');
    });
    grid.appendChild(card);
  });
  galleryBuilt = true;
}

// ---------- AUTOMATIC COUNTDOWN CALCULATOR ----------
const startDate = new Date("2025-02-06");

function startCountdown() {
  const today = new Date();
  const diff = today - startDate;
  const daysTogether = Math.floor(diff / (1000 * 60 * 60 * 24));
  const dayElement = document.getElementById('dayCount');
  if (dayElement) dayElement.textContent = daysTogether;
}

// ---------- EFFECT: VIRTUAL HUG ----------
function showHug() {
  const overlay = document.getElementById('heartOverlay');
  if (!overlay) return;
  overlay.innerHTML = "❤️";
  overlay.classList.add('show');
  setTimeout(() => overlay.classList.remove('show'), 2200);
}

// ---------- BACKGROUND EFFECTS: FLOATING HEARTS GENERATOR ----------
function createFloatingHearts() {
  const bg = document.getElementById('heartBg');
  if(!bg) return;
  setInterval(() => {
    const heart = document.createElement('div');
    heart.className = 'floating-heart';
    heart.innerHTML = '❤️';
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.animationDuration = (Math.random() * 3 + 5) + 's';
    heart.style.fontSize = (Math.random() * 0.8 + 0.7) + 'rem';
    bg.appendChild(heart);
    
    setTimeout(() => { heart.remove(); }, 8000);
  }, 900);
}

// ---------- LIVE REALTIME TIMER FOR INTRO COVER ----------
function initLiveTimer() {
  const coverStartDate = new Date("2025-02-06T00:00:00");
  const timerElement = document.getElementById('liveTimer');
  
  if (!timerElement) return;

  setInterval(() => {
    const now = new Date();
    const diff = now - coverStartDate;

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);

    timerElement.innerHTML = `
      <span class="t-block">${days}d</span>
      <span class="t-block">${hours}h</span>
      <span class="t-block">${minutes}m</span>
      <span class="t-block">${seconds}s</span>
    `;
  }, 1000);
}

// ---------- ISI SURAT CINTA UNTUK CARINA ----------
const isiSuratCarina = `Hai Sayang... ❤️\n\nLewat halaman kecil ini, aku cuma mau bilang terima kasih ya. Terima kasih sudah hadir, bertahan, dan menjadi bagian paling indah dalam hidupku. Bersamamu, aku belajar banyak tentang arti kenyamanan dan ketulusan.\n\nAku tidak tahu apa yang menanti kita di depan nanti, tapi satu hal yang pasti: selama tanganmu masih menggenggam tanganku, aku akan selalu memilih berjuang untuk menjaga senyuman favoritku itu—senyumanmu.\n\nI love you more than words can say, Carina Yulia Putri. ✨`;

let typingStarted = false;

// ---------- EFEK TOMBOL KEJUTAN INTRO (SUDAH DIGABUNG & DIPERBAIKI) ----------
function triggerIntroSurprise() {
  // 1. Jalankan sabetan efek hati besar di layar
  showHug(); 

  // 2. Mainkan musik latar jika belum terputar
  if (isPlayerReady && player && typeof player.playVideo === 'function') {
    player.playVideo();
    player.unMute();
    const musicBtn = document.getElementById('musicToggle');
    if (musicBtn) musicBtn.classList.add('visible');
  }

  // 3. Ubah tombol menjadi penanda surat terbuka
  const btn = document.getElementById('triggerBtn');
  if (btn) {
    btn.innerHTML = "Surat Terbuka 💌";
    btn.style.opacity = "0.6";
    btn.style.pointerEvents = "none";
  }

  // 4. Munculkan kotak surat dengan animasi melebar
  const wrapper = document.getElementById('loveLetterWrapper');
  if (wrapper) {
    wrapper.classList.add('letter-open');
  }

  // 5. Jalankan efek mengetik surat otomatis (Typing Effect)
  if (!typingStarted) {
    typingStarted = true;
    let i = 0;
    const targetText = document.getElementById('loveLetterText');
    
    if (targetText) {
      function typeWriter() {
        if (i < isiSuratCarina.length) {
          if (isiSuratCarina.charAt(i) === '\n') {
            targetText.innerHTML += '<br>';
          } else {
            targetText.innerHTML += isiSuratCarina.charAt(i);
          }
          i++;
          setTimeout(typeWriter, 45); 
        }
      }
      typeWriter();
    }
  }

  // 6. Semburkan letupan kembang api/ledakan hati kecil di sekitar tombol
  const bg = document.getElementById('heartBg');
  if (!bg) return;
  for (let i = 0; i < 15; i++) {
    setTimeout(() => {
      const heart = document.createElement('div');
      heart.className = 'floating-heart';
      heart.innerHTML = '❤️';
      heart.style.left = (Math.random() * 80 + 10) + 'vw';
      heart.style.top = '75vh';
      heart.style.animationDuration = (Math.random() * 2 + 2) + 's';
      heart.style.fontSize = (Math.random() * 1.5 + 1) + 'rem';
      bg.appendChild(heart);
      setTimeout(() => { heart.remove(); }, 3000);
    }, i * 80);
  }
}

// ---------- INITIALIZATION (DOM LOAD) ----------
document.addEventListener('DOMContentLoaded', () => {
  createFloatingHearts();
  handleScrollReveal(); 
  playIntroVideoOnLoad(); 
  initLiveTimer();
});