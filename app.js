const song_list = document.querySelector(".song-list");
const music_name = document.querySelector(".music_name");
const play_pause = document.querySelector(".play-pause");
const next = document.querySelector(".next");
const prev = document.querySelector(".prev");
const audio = document.querySelector("audio");
const darkmode = document.querySelector("#darkmode");
const body = document.querySelector("body");
const popular_list = document.querySelector(".popular-list")

darkmode.addEventListener("click", () => {
  body.classList.toggle("active");
});
let sanoq = 0;


const musics = [
  {
    id: 0,
    artist: "Qazaq",
    title: "Sayan",
    music: "audio/sayan.mp3",
  },
  {
    id: 1,
    artist: "Mirzah",
    title: "Yeni_bastan",
    music: "audio/bastan.mp3",
  },
  {
    id: 2,
    artist: "Kirach",
    title: "Zerda",
    music: "audio/zerda.mp3",
  },
  {
    id: 3,
    artist: "Billi",
    title: "Birds",
    music: "audio/BIRDS.mp3",
  },
  {
    id: 4,
    artist: "Billi",
    title: "Wildflower",
    music: "audio/WILDFLOWER.mp3",
  },
  {
    id: 5,
    artist: "Kirach",
    title: "Azar",
    music: "audio/azar.mp3",
  },
  {
    id: 6,
    artist: "Mirzah",
    title: "Dardi sansan",
    music: "audio/yuragim_dardi_sansan.mp3",
  },
];

let artistName

musics.forEach((item) => {
  song_list.innerHTML += `
    <div onclick="musicDraw(${item.id})" 
    class="song-item">
      <img src="imgs/c1.png" alt="" />
      <div class="song-details">
        <p class="song-title">${item.title}</p>
        <p class="song-artist">${item.artist}</p>
      </div>
      <span class="time">6:06</span>
    </div>
  `;
});

const musicDraw = (id) => {
  sanoq = id;
  artistName = musics[id].artist;
  playMusics();
  showPopularSongs();
  play_pause.innerHTML = `<i class="fa-solid fa-pause"></i>`;
  audio.play();
};

const playMusics = () => {
  music_name.textContent = musics[sanoq].title;
  audio.src = musics[sanoq].music;
};

playMusics();


play_pause.innerHTML = `<i class="fa-solid fa-play"></i>`;

play_pause.addEventListener("click", () => {
  if (audio.paused) {
    audio.play();
    play_pause.innerHTML = `<i class="fa-solid fa-pause"></i>`;
  } else {
    audio.pause();
    play_pause.innerHTML = `<i class="fa-solid fa-play"></i>`;
  }

});

next.addEventListener("click", () => {
  sanoq++;

  if (sanoq >= musics.length) {
    sanoq = 0;
  }

  playMusics();
  showPopularSongs();

  audio.play();

  play_pause.innerHTML = `<i class="fa-solid fa-pause"></i>`;
});

prev.addEventListener("click", () => {
  sanoq--;

  if (sanoq < 0) {
    sanoq = musics.length - 1;
  }

  playMusics();
  showPopularSongs();

  audio.play();

  play_pause.innerHTML = `<i class="fa-solid fa-pause"></i>`;
});

const showPopularSongs = () => {
  popular_list.innerHTML = "";

  musics
    .filter((item) => item.artist === artistName)
    .forEach((item) => {
      popular_list.innerHTML += `
        <div class="mini-song">
          <img src="imgs/c3.png" alt="" />

          <p>
            ${item.artist}
            <span style="display:block; font-size:12px">
              ${item.title}
            </span>
          </p>

          <span class="ms-auto">5:18</span>
        </div>
      `;
    });
};


showPopularSongs()