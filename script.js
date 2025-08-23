console.log('Spotify Music Player Initialized');
let currentSong = new Audio();
let songs = [];
let currFolder = "songs";
let currentlyPlayingElement = null;

function secondsToMinutesSeconds(seconds) {
    if (isNaN(seconds) || seconds < 0) {
        return "00:00";
    }

    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = Math.floor(seconds % 60);

    const formattedMinutes = String(minutes).padStart(2, '0');
    const formattedSeconds = String(remainingSeconds).padStart(2, '0');

    return `${formattedMinutes}:${formattedSeconds}`;
}

async function getSongs(folder) {
    currFolder = folder;
    
    try {
        // Get the list of songs from the folder
<<<<<<< HEAD
        let a = await fetch(`${folder}/`);
=======
        let a = await fetch(`./${folder}/`);
>>>>>>> a8b1a0ce819182b67a9fb82cebee9b1b0ba64ab1
        let response = await a.text();
        let div = document.createElement("div");
        div.innerHTML = response;
        let as = div.getElementsByTagName("a");
        songs = [];
        
        for (let index = 0; index < as.length; index++) {
            const element = as[index];
            if (element.href.endsWith(".mp3")) {
                // Extract just the filename from the full URL
                let fileName = element.href.split('/').pop();
                songs.push(fileName);
            }
        }

        // Show all the songs in the playlist
        let songUL = document.querySelector(".songList").getElementsByTagName("ul")[0];
        songUL.innerHTML = "";
        
        for (const song of songs) {
            let displayName = decodeURI(song).replace('.mp3', '');
            songUL.innerHTML = songUL.innerHTML + `<li>
                <img class="invert" width="34" src="img/music.svg" alt="">
                <div class="info">
                    <div>${displayName}</div>
                    <div>Artist</div>
                </div>
                <div class="playnow">
                    <span>Play Now</span>
                    <img class="invert" src="img/play.svg" alt="">
                </div>
            </li>`;
        }

        // Attach an event listener to each song
        Array.from(document.querySelector(".songList").getElementsByTagName("li")).forEach(e => {
            // Click on the entire list item plays the song
            e.addEventListener("click", (event) => {
                // Only trigger if not clicking on the play button itself
                if (!event.target.closest('.playnow')) {
                    let songName = e.querySelector(".info").firstElementChild.innerHTML.trim() + '.mp3';
                    playMusic(songName);
                }
            });
            
            // Click on the play button toggles play/pause for that song
            const playButton = e.querySelector('.playnow');
            if (playButton) {
                playButton.addEventListener("click", () => {
                    let songName = e.querySelector(".info").firstElementChild.innerHTML.trim() + '.mp3';
                    
                    // If this is the currently playing song, toggle play/pause
                    if (currentlyPlayingElement === e) {
                        if (currentSong.paused) {
                            playMusic(songName);
                        } else {
                            currentSong.pause();
                            document.getElementById("play").src = "img/play.svg";
                            const playIcon = e.querySelector('.playnow img');
                            if (playIcon) {
                                playIcon.src = "img/play.svg";
                            }
                            currentlyPlayingElement = null;
                        }
                    } else {
                        // If it's a different song, play it
                        playMusic(songName);
                    }
                });
            }
        });

        return songs;
    } catch (error) {
        console.error("Error loading songs:", error);
        return [];
    }
}

const playMusic = (track, pause = false) => {
<<<<<<< HEAD
    currentSong.src = `${currFolder}/` + encodeURIComponent(track);
=======
    currentSong.src = `./${currFolder}/` + encodeURIComponent(track);
>>>>>>> a8b1a0ce819182b67a9fb82cebee9b1b0ba64ab1
    
    // Reset previous playing element's icon if it exists
    if (currentlyPlayingElement) {
        const playIcon = currentlyPlayingElement.querySelector('.playnow img');
        if (playIcon) {
            playIcon.src = "img/play.svg";
        }
    }
    
    // Update play button to pause state immediately when a song starts playing
    if (!pause) {
        document.getElementById("play").src = "img/pause.svg";
        
        // Find and update the playlist item for this track
        const playlistItems = document.querySelectorAll(".songList li");
        for (const item of playlistItems) {
            const songName = item.querySelector(".info").firstElementChild.innerHTML.trim() + '.mp3';
            if (songName === track) {
                const playIcon = item.querySelector('.playnow img');
                if (playIcon) {
                    playIcon.src = "img/pause.svg";
                    currentlyPlayingElement = item;
                }
                break;
            }
        }
        
        currentSong.play()
            .then(() => {
                // Button state is already set to pause
            })
            .catch(error => {
                console.error("Error playing audio:", error);
                // If playback fails, revert to play button
                document.getElementById("play").src = "img/play.svg";
                if (currentlyPlayingElement) {
                    const playIcon = currentlyPlayingElement.querySelector('.playnow img');
                    if (playIcon) {
                        playIcon.src = "img/play.svg";
                    }
                    currentlyPlayingElement = null;
                }
            });
    }
    
    let displayName = decodeURI(track).replace('.mp3', '');
    document.querySelector(".songinfo").innerHTML = displayName;
    document.querySelector(".songtime").innerHTML = "00:00 / 00:00";
}

async function displayAlbums() {
    console.log("Displaying albums");
    
    try {
        // Get the list of all songs
<<<<<<< HEAD
        let a = await fetch(`songs/`);
=======
        let a = await fetch(`./songs/`);
>>>>>>> a8b1a0ce819182b67a9fb82cebee9b1b0ba64ab1
        let response = await a.text();
        let div = document.createElement("div");
        div.innerHTML = response;
        let anchors = div.getElementsByTagName("a");
        let cardContainer = document.querySelector(".cardContainer");
        
        // Clear existing cards
        cardContainer.innerHTML = '';
        
        // Filter and process only MP3 files
        let imgIndex = 1;
        let mp3Files = Array.from(anchors).filter(anchor => 
            anchor.href.endsWith('.mp3')
        );
        
        console.log(`Found ${mp3Files.length} MP3 files`);
        
        // Create a card for each song
        for (const anchor of mp3Files) {
            const imgPath = `songsimg/play${imgIndex}.png`; // use your correct folder (songsimg or img/songsimg)

            let fileName = anchor.href.split('/').pop();
            let displayName = decodeURI(fileName).replace('.mp3', '');
            
            // Create card HTML for each song
            const card = document.createElement('div');
            card.className = 'card';
            card.dataset.song = fileName;
            card.innerHTML = `
                <div class="play">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M5 20V4L19 12L5 20Z" stroke="#141B34" fill="#000" stroke-width="1.5" stroke-linejoin="round" />
                    </svg>
                </div>
                <img src="${imgPath}" alt="${displayName} Cover">
                <h2>${displayName}</h2>
                <p>Music Track</p>
            `;
            
            cardContainer.appendChild(card);
            imgIndex = imgIndex === 29 ? 1 : imgIndex + 1;

            
            // Add click event to play the specific song
            card.addEventListener('click', () => {
                console.log(`Playing song: ${fileName}`);
                playMusic(fileName);
            });
        }
        
        console.log(`Created ${mp3Files.length} song cards`);
        
    } catch (error) {
        console.error("Error displaying albums:", error);
    }
}

async function main() {
    // Wait for DOM to be fully loaded
    document.addEventListener('DOMContentLoaded', async () => {
        // Get the list of all the songs
        songs = await getSongs("songs");
        
        if (songs.length > 0) {
            playMusic(songs[0], true);
        }

        // Display all the albums on the page
        await displayAlbums();

        // Get DOM elements after they are loaded
        const play = document.getElementById("play");
        const previous = document.getElementById("previous");
        const next = document.getElementById("next");

        // Attach an event listener to play button
        if (play) {
            play.addEventListener("click", () => {
                if (currentSong.paused) {
                    currentSong.play()
                        .then(() => {
                            play.src = "img/pause.svg";
                        })
                        .catch(error => {
                            console.error("Error playing audio:", error);
                        });
                } else {
                    currentSong.pause();
                    play.src = "img/play.svg";
                }
            });
        }

        // Listen for timeupdate event
        currentSong.addEventListener("timeupdate", () => {
            document.querySelector(".songtime").innerHTML = `${secondsToMinutesSeconds(currentSong.currentTime)} / ${secondsToMinutesSeconds(currentSong.duration)}`;
            if (currentSong.duration) {
                document.querySelector(".circle").style.left = (currentSong.currentTime / currentSong.duration) * 100 + "%";
            }
        });

        // Add an event listener to seekbar
        document.querySelector(".seekbar").addEventListener("click", e => {
            if (currentSong.duration) {
                let percent = (e.offsetX / e.target.getBoundingClientRect().width) * 100;
                document.querySelector(".circle").style.left = percent + "%";
                currentSong.currentTime = ((currentSong.duration) * percent) / 100;
            }
        });

        // Add an event listener for hamburger
        document.querySelector(".hamburger").addEventListener("click", () => {
            document.querySelector(".left").style.left = "0";
        });

        // Add an event listener for close button
        document.querySelector(".close").addEventListener("click", () => {
            document.querySelector(".left").style.left = "-120%";
        });

        // Add an event listener to previous button
        if (previous) {
            previous.addEventListener("click", () => {
                if (songs.length > 0) {
                    let currentTrack = currentSong.src.split('/').pop();
                    let index = songs.indexOf(currentTrack);
                    if (index === -1) index = 0;
                    
                    if ((index - 1) >= 0) {
                        playMusic(songs[index - 1]);
                    }
                }
            });
        }

        // Add an event listener to next button
        if (next) {
            next.addEventListener("click", () => {
                if (songs.length > 0) {
                    let currentTrack = currentSong.src.split('/').pop();
                    let index = songs.indexOf(currentTrack);
                    if (index === -1) index = 0;
                    
                    if ((index + 1) < songs.length) {
                        playMusic(songs[index + 1]);
                    }
                }
            });
        }

        // Add an event to volume slider
        const volumeInput = document.querySelector(".range input");
        if (volumeInput) {
            volumeInput.addEventListener("input", (e) => {
                currentSong.volume = parseInt(e.target.value) / 100;
                if (currentSong.volume > 0) {
                    document.querySelector(".volume>img").src = "img/volume.svg";
                }
            });
        }

        // Add event listener to mute button
        const volumeImg = document.querySelector(".volume>img");
        if (volumeImg) {
            volumeImg.addEventListener("click", e => {
                if (e.target.src.includes("volume.svg")) {
                    e.target.src = "img/mute.svg";
                    currentSong.volume = 0;
                    document.querySelector(".range input").value = 0;
                } else {
                    e.target.src = "img/volume.svg";
                    currentSong.volume = 0.5;
                    document.querySelector(".range input").value = 50;
                }
            });
        }
    });
}

// Start the application
main();
