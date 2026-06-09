const bands = [
  { id: 1, name: "Noites em Neon" },
  { id: 2, name: "Lagum" },
  { id: 3, name: "Replay" },
  { id: 4, name: "Ecos do Silêncio" },
  { id: 5, name: "Skank" },
  { id: 6, name: "Sinais no Escuro" },
  { id: 7, name: "Manos e mais" },
  { id: 8, name: "Fragmentos de Nós" },
];

let following = false;
let playingIndex = null;

function renderGrid() {
  const grid = document.getElementById('bands-grid');
  grid.innerHTML = bands.map(b => `
    <div class="band-card" onclick="goToBand(${b.id})">
      <div class="band-img">[Imagem]</div>
      <div class="band-name-box">${b.name}</div>
      <button class="btn-ver" onclick="event.stopPropagation(); goToBand(${b.id})">Ver perfil</button>
    </div>
  `).join('');
}

function renderSongs() {
  document.getElementById('songs-list').innerHTML = [1,2,3,4,5].map(i => `
    <div class="song-item">
      <div class="song-left">
        <button class="play-btn" id="play-${i}" onclick="togglePlay(${i})">▶</button>
        <div class="song-name"></div>
      </div>
      <div class="song-dur"></div>
    </div>
  `).join('');
}

function renderShows() {
  document.getElementById('shows-list').innerHTML = [1,2,3].map(() => `
    <div class="show-item">
      <div class="show-info">
        <div class="show-row">
          <span class="show-icon">📅</span>
          <div class="show-line" style="width:128px"></div>
        </div>
        <div class="show-row">
          <span class="show-icon">📍</span>
          <div class="show-line" style="width:192px"></div>
        </div>
      </div>
      <button class="btn-details">Ver detalhes</button>
    </div>
  `).join('');
}

function goHome() {
  following = false;
  playingIndex = null;
  document.getElementById('page-home').classList.add('active');
  document.getElementById('page-band').classList.remove('active');
  window.scrollTo(0, 0);
}

function goToBand(id) {
  following = false;
  playingIndex = null;

  const band = bands.find(b => b.id === id);
  document.getElementById('band-title').textContent = band.name;
  document.getElementById('btn-follow').textContent = '♡ Seguir';
  document.getElementById('btn-follow').classList.remove('following');

  renderSongs();
  renderShows();

  document.getElementById('page-home').classList.remove('active');
  document.getElementById('page-band').classList.add('active');
  window.scrollTo(0, 0);
}

function toggleFollow() {
  following = !following;
  const btn = document.getElementById('btn-follow');
  btn.textContent = following ? '♥ Seguindo' : '♡ Seguir';
  btn.classList.toggle('following', following);
}

function togglePlay(i) {
  playingIndex = (playingIndex === i) ? null : i;

  [1,2,3,4,5].forEach(n => {
    const el = document.getElementById(`play-${n}`);
    if (!el) return;
    el.textContent = '▶';
    el.classList.remove('playing');
  });

  if (playingIndex !== null) {
    const el = document.getElementById(`play-${playingIndex}`);
    if (el) { el.textContent = '⏸'; el.classList.add('playing'); }
  }
}

document.querySelector('.search-bar input').addEventListener('input', function () {
  const q = this.value.toLowerCase();
  document.querySelectorAll('.band-card').forEach(card => {
    const name = card.querySelector('.band-name-box').textContent.toLowerCase();
    card.style.display = name.includes(q) ? '' : 'none';
  });
});

renderGrid();
