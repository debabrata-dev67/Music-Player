// Play Now Button DOM

const playNowBtn = document.getElementById("playNowBtn");
const musicStatus = document.getElementById("musicStatus");

if (playNowBtn) {
    playNowBtn.addEventListener("click", () => {
        musicStatus.innerText = "Now Playing 🎶";
    });
}


// Song Management System

const addSongBtn = document.getElementById("addSongBtn");
const songContainer = document.getElementById("songContainer");

let songs = JSON.parse(localStorage.getItem("songs")) || [];
let playlist =
    JSON.parse(localStorage.getItem("playlist")) || [];

displaySongs();
updatePlaylistCount();

if (addSongBtn) {
    addSongBtn.addEventListener("click", () => {

        const songName = document.getElementById("songName").value;
        const artistName = document.getElementById("artistName").value;
        const songDuration = document.getElementById("songDuration").value;

        if (!songName || !artistName || !songDuration) {
            alert("Please fill all fields");
            return;
        }

        const song = {
            songName,
            artistName,
            songDuration
        };

        songs.push(song);

        localStorage.setItem(
            "songs",
            JSON.stringify(songs)
        );

        displaySongs();

        document.getElementById("songName").value = "";
        document.getElementById("artistName").value = "";
        document.getElementById("songDuration").value = "";
    });
}

// Display Songs

function displaySongs(songList = songs) {

    songContainer.innerHTML = "";

    songList.forEach((song, index) => {

        songContainer.innerHTML += `
        
        <div class="bg-gray-800 p-5 rounded-xl shadow-lg">

            <h3 class="text-xl font-bold mb-2">
                ${song.songName}
            </h3>

            <p>Artist: ${song.artistName}</p>

            <p>Duration: ${song.songDuration}</p>

            <div class="flex gap-3 mt-4">

                <button
                    onclick="viewSong(${index})"
                    class="bg-blue-500 px-4 py-2 rounded">

                    View Details

                </button>

                <button
                    onclick="deleteSong(${index})"
                    class="bg-red-500 px-4 py-2 rounded">

                    Delete

                </button>

                <button
                    onclick="addToPlaylist(${index})"
                    class="bg-green-500 px-4 py-2 rounded">

Add To Playlist

</button>

            </div>

        </div>
        `;
    });
}


// Delete Song

function deleteSong(index) {

    songs.splice(index, 1);

    localStorage.setItem(
        "songs",
        JSON.stringify(songs)
    );

    displaySongs();
}


// ADD To playlist
function addToPlaylist(index) {

    playlist.push(songs[index]);

    localStorage.setItem(
        "playlist",
        JSON.stringify(playlist)
    );

    updatePlaylistCount();

    alert("Song Added To Playlist 🎵");
}

// View Details

function viewSong(index) {

    const song = songs[index];

    alert(
        `Song Name: ${song.songName}
Artist: ${song.artistName}
Duration: ${song.songDuration}`
    );
}


// Search Logic
const searchInput = document.getElementById("searchInput");

searchInput.addEventListener("keyup", () => {

    const searchValue =
        searchInput.value.toLowerCase();

    const filteredSongs = songs.filter(song =>
        song.songName
            .toLowerCase()
            .includes(searchValue)
    );

    displaySongs(filteredSongs);
});

// Update playlist 
function updatePlaylistCount() {

    document.getElementById(
        "playlistCount"
    ).innerText =
        `Playlist Songs: ${playlist.length}`;
}