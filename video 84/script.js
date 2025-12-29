console.log("lets start a javascript project");

let currentSong = new Audio();
let songs;
let currFolder;


async function fetchSongs(songs) {
    // currFolder=folder;
    let a = await fetch("http://127.0.0.1:3000/songs/");
    let respose = await a.text();
    console.log(respose);
    let div = document.createElement('div');
    div.innerHTML = respose;
    let as = div.getElementsByTagName('a');
    // console.log(as);

    songs = [];
    for (let index = 0; index < as.length; index++) {
        const element = as[index];
        if (element.href.endsWith('.mp3')) {
            songs.push(element.href.split("/songs/")[1]);
        }

    }
    return songs;
}


const playMusic = (track, pause = false) => {
    // let audio = new Audio("/songs/" + track);    
    // audio.play();
    
    currentSong.src = '/' + track;
    if (!pause) {
        currentSong.play();
        play.src = "pause.svg"

    }
    document.querySelector(".songInfo").innerHTML = decodeURI(track);
    document.querySelector(".songtime").innerHTML = "00:00 / 00:00";
}

async function main() {

// const songId = getSelectedSongId();

    songs = await fetchSongs("/songs/");
    playMusic(songs[0], true);


    let songUl = document.querySelector('.songList').getElementsByTagName("ul")[0];
    for (const song of songs) {
        songUl.innerHTML += `<li><img class="invert" src="music.svg" alt="">
                            <div class="info">
                                <div>${song.replaceAll("%20", " ")}</div>
                                <div>bimal</div>
                            </div>
                            <div class="playNow">
                                <span>Play Now</span>
                                <img class="invert" src="play.svg" alt="">
                            </div>
        </li>`;
    }
    // // play the first songs

    // var audio = new Audio(songs[0]);
    // audio.play();

    // audio.addEventListener("loadeddata", () => {
    //     let duration = audio.duration;
    //     console.log("duration ", duration);
    // });

    // Attach event listener to all play buttons
    Array.from(document.querySelector(".songList").getElementsByTagName('li')).forEach(e => {
        e.addEventListener('click', () => {
            console.log(e.querySelector('.info').firstElementChild.innerHTML);
            playMusic(e.querySelector('.info').firstElementChild.innerHTML.trim())
        });
    });

    // Attach event listener to play button in playbar
    document.getElementById('play').addEventListener('click', () => {
        if (currentSong.paused) {
            currentSong.play();
            play.src = "pause.svg"
        } else {
            currentSong.pause();
            play.src = "play.svg"
        }
    });
    // listen to time update event of audio
    currentSong.addEventListener('timeupdate', () => {
        let currentTime = currentSong.currentTime;
        let duration = currentSong.duration;
        // console.log(currentTime,duration);
        let min1 = Math.floor(currentTime / 60);
        let sec1 = Math.floor(currentTime % 60);
        let min2 = Math.floor(duration / 60);
        let sec2 = Math.floor(duration % 60);
        if (sec1 < 10) {
            sec1 = "0" + sec1;
        }
        if (sec2 < 10) {
            sec2 = "0" + sec2;
        }
        document.querySelector(".songtime").innerHTML = `${min1}:${sec1} / ${min2}:${sec2}`;
        document.querySelector(".circle").style.left = (currentTime / duration) * 100 + "%"
    });

    // add an event listener to the seekbar
    document.querySelector(".seekbar").addEventListener('click', (e) => {
        let percent = (e.offsetX / e.target.getBoundingClientRect().width) * 100;
        document.querySelector(".circle").style.left = percent + "%";
        // console.log(percent);

        currentSong.currentTime = ((currentSong.duration) * percent) / 100;

    });

    // add an event listener for hamburger

    document.querySelector(".hamburger").addEventListener("click", () => {
        document.querySelector(".left").style.left = "0"
    })

    //  add an event listener for close buttons
    document.querySelector(".close").addEventListener("click", () => {
        document.querySelector(".left").style.left = "-110%"
    })

    // add an event listener to previous and next

    previous.addEventListener("click", () => {
        currentSong.pause()
        console.log("Previouse clicked")
         let index= songs.indexOf(currentSong.src.split("/").slice(-1)[0])
        if(index-1>=0){
            playMusic(songs[index-1])
        }
    })
    next.addEventListener("click", () => {
        currentSong.pause()
        console.log("Next clicked")
        let index= songs.indexOf(currentSong.src.split("/").slice(-1)[0])
        if(index+1< songs.length){
            playMusic(songs[index+1])
        }
    })
    // add an event to volume
  document.querySelector(".range").getElementsByTagName("input")[0].addEventListener("change",(e)=>{
    console.log("setting volume to", e.target.value)
    currentSong.volume = parseInt(e.target.value)/100
  })  

}
main()
