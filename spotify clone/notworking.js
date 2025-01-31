let currentSong = new Audio();
let songs;
let currfolder;

function secondsTominutesSeconds(seconds) {
  if (isNaN(seconds) || seconds < 0) {
    return "00:00 ";
  }
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = Math.floor(seconds % 60);
  const formattedMinutes = String(minutes).padStart(2, '0');
  const formattedSeconds = String(remainingSeconds).padStart(2, '0');
  return `${formattedMinutes}:${formattedSeconds}`;
}
async function getSongs(folder) {
  currfolder = folder;
  let response = await fetch(`${folder}/`);
  let text = await response.text();

  let div = document.createElement("div");
  div.innerHTML = text;
  let as = div.getElementsByTagName("a");
  songs = [];

  for (let i = 0; i < as.length; i++) {
    const element = as[i];
    if (element.href.endsWith(".mp3")) {
      songs.push(element.href.split(`/${currfolder}/`)[1]);
    }
  }
}

const playMusic = (track, pause = false) => {
  currentSong.src = `/${currfolder}/` + track;
  if (!pause) {
    currentSong.play();
  }

  document.querySelector(".songinfo").innerHTML = track;
  document.querySelector(".songtime").innerHTML = "00:00/00:00";
}

async function displayAlbums() {
  let response = await fetch(`songs/`);
  let text = await response.text();
  let div = document.createElement("div");
  div.innerHTML = text;
  let cardContainer = document.querySelector(".cardContainer");
  let anchors = div.getElementsByTagName("a");
  let array = Array.from(anchors);
  for (let index = 0; index < array.length; index++) {
    let e = array[index];
    if (e.href.includes("/songs")) {
      let folder = e.href.split("/").slice(-2)[0];
      let response = await fetch(`songs/${folder}/info.json`);
      let json = await response.json();
      cardContainer.innerHTML += `<div data-folder="${folder}" class="card">
        <div class="play">
          <img src="image/play-circle-02-stroke-rounded.svg" alt="">
        </div>
        <img src="songs/${folder}/cover.jpeg">
        <h2>${json.title}</h2>
        <p>${json.description}</p>
      </div>`;
    }
  }
  Array.from(document.getElementsByClassName("card")).forEach(e => {
    e.addEventListener("click", async item => {
      console.log(item.currentTarget.dataset.folder);
      await getSongs(`songs/${item.currentTarget.dataset.folder}`);
    });
  });
}

async function main() {
  await getSongs("songs/keshi");

  playMusic(songs[0].replaceAll("%20", " "), true);
  let SongUl = document.querySelector(".songList ul");
  SongUl.innerHTML = "";

  for (const song of songs) {
    SongUl.innerHTML += `
      <li>
        <img class="invert" src="image/music.svg" alt="">
        <div class="info">
          <div class="hidden">${song.replaceAll("%20", " ")}</div>
          <div>${song.replaceAll("%20", " ").replaceAll("(OfficialVideo).mp3", " ").replaceAll("(OfficialLyricsVideo).mp3", " ").replaceAll("(OfficialMusicVideo).mp3", " ").replaceAll(".mp3", " ").split("-")[1]}</div>
          <div>by : ${song.replaceAll("%20", " ").replaceAll("(OfficialVideo).mp3", " ").replaceAll("(OfficialLyricsVideo).mp3", " ").replaceAll("(OfficialMusicVideo).mp3", " ").replaceAll(".mp3", " ").split("-")[0]}</div>
        </div>
        <div class="playnow">
          <span>Playnow</span>
          <img class="invert" src="image/play.svg" alt="">
        </div>
      </li>
    `;
  }

  Array.from(document.querySelectorAll(".songList li")).forEach(e => {
    e.addEventListener("click", () => {
      playMusic(e.querySelector(".info .hidden").innerHTML.trim());
      play.src = "image/pause.svg";
    });
  });

  play.addEventListener("click", () => {
    if (currentSong.paused) {
      currentSong.play();
      play.src = "image/pause.svg";
    } else {
      currentSong.pause();
      play.src = "image/play.svg";
    }
  });

  currentSong.addEventListener("timeupdate", () => {
    document.querySelector(".songtime").innerHTML = `${secondsTominutesSeconds(currentSong.currentTime)} / ${secondsTominutesSeconds(currentSong.duration)}`;
    document.querySelector(".circle").style.left = (currentSong.currentTime / currentSong.duration) * 100 + "%";
  });

  document.querySelector(".seekbar").addEventListener("click", e => {
    let percent = (e.offsetX / e.target.getBoundingClientRect().width) * 100;
    document.querySelector(".circle").style.left = percent + "%";
    currentSong.currentTime = (currentSong.duration * percent) / 100;
  });

  document.querySelector(".hamburger").addEventListener("click", () => {
    document.querySelector(".left").style.left = "-1%";
  });

  document.querySelector(".closed").addEventListener("click", () => {
    document.querySelector(".left").style.left = "-110%";
  });

  previous.addEventListener("click", () => {
    let index = songs.indexOf(currentSong.src.split("/").slice(-1)[0]);
    if ((index - 1) >= 0) {
      playMusic(songs[index - 1]);
    }
  });

  next.addEventListener("click", () => {
    let index = songs.indexOf(currentSong.src.split("/").slice(-1)[0]);
    if ((index + 1) < songs.length) {
      playMusic(songs[index + 1]);
    }
  });

  document.querySelector(".range input").addEventListener("change", e => {
    currentSong.volume = parseInt(e.target.value) / 100;
  });


}

main();