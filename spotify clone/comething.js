console.log("lets write java script");

let currentSong = new Audio();
let songs = [];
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
    let response = await fetch(`http://127.0.0.1:5500/${folder}/`);
    let text = await response.text();
    console.log(text);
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
    document.querySelector(".songtime").innerHTML = "00:00 / 00:00";
}

async function main() {
    // Getting the list of all songs
    await getSongs("songs/keshi");
    playMusic(currentSong.src = songs[0].replaceAll("%20", " "), true);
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
                    <span>Play now</span>
                    <img class="invert" src="image/play.svg" alt="">
                </div>
            </li>
        `;
    }

    // Attach an event listener to each song
    Array.from(document.querySelectorAll(".songList li")).forEach(e => {
        e.addEventListener("click", element => {
            console.log(e.querySelector(".info .hidden").innerHTML);
            playMusic(e.querySelector(".info .hidden").innerHTML.trim());
            play.src = "image/pause.svg";
        });
    });

    // Attach an event listener to play/pause button
    play.addEventListener("click", () => {
        if (currentSong.paused) {
            currentSong.play();
            play.src = "image/pause.svg";
        } else {
            currentSong.pause();
            play.src = "image/play.svg";
        }
    });

    // Listen for timeupdate event
    currentSong.addEventListener("timeupdate", (e) => {
        console.log(currentSong.currentTime, currentSong.duration);
        document.querySelector(".songtime").innerHTML = `${secondsTominutesSeconds(currentSong.currentTime)} / ${secondsTominutesSeconds(currentSong.duration)}`;
        document.querySelector(".circle").style.left = (currentSong.currentTime / currentSong.duration) * 100 + "%";
    });

    // Add an event listener to seek bar
    document.querySelector(".seekbar").addEventListener("click", e => {
        let percent = (e.offsetX / e.target.getBoundingClientRect().width) * 100;
        document.querySelector(".circle").style.left = percent + "%";
        currentSong.currentTime = (currentSong.duration * percent) / 100;
    });

    // Add event listeners for hamburger menu
    document.querySelector(".hamburger").addEventListener("click", () => {
        document.querySelector(".left").style.left = "-1%";
    });

    document.querySelector(".closed").addEventListener("click", () => {
        document.querySelector(".left").style.left = "-110%";
        console.log("clicked closed");
    });

    // Add event listeners for previous and next buttons
    previous.addEventListener("click", () => {
        console.log("prev clicked");
        let index = songs.indexOf(currentSong.src.split("/").slice(-1)[0]);
        console.log(currentSong.src.split("/").slice(-1)[0]);
        console.log(songs, index);
        if (index - 1 >= 0) {
            playMusic(songs[index - 1]);
        }
    });

    next.addEventListener("click", () => {
        let index = songs.indexOf(currentSong.src.split("/").slice(-1)[0]);
        console.log(currentSong.src.split("/").slice(-1)[0]);
        console.log(songs);
        if (index + 1 < songs.length) {
            playMusic(songs[index + 1]);
        }
    });

    // Add an event listener to volume control
    document.querySelector(".range input").addEventListener("change", (e) => {
        console.log(e, e.target, e.target.value);
        currentSong.volume = parseInt(e.target.value) / 100;
    });

    // Load the songs when the card is clicked
    Array.from(document.getElementsByClassName("card")).forEach(e => {
        e.addEventListener("click", async item => {
            let folder = item.currentTarget.dataset.folder;
            await getSongs(`songs/${folder}`);
            // Update song list after loading new folder
            main();
        });
    });
}

main();