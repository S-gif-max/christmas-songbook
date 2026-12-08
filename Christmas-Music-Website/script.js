
const songs = [
    {
        id: 1,
        title: "Hark! The Herald Angels Sing",
        lyrics: `Hark! The herald angels sing
"Glory to the new-born king
Peace on earth and mercy mild
God and sinners reconciled"

Joyful all ye nations rise
Join the triumph of the skies
With angelic host proclaim
"Christ is born in Bethlehem"

Hark! The herald angels sing
"Glory to the new-born king"

Hail the heaven-born Prince of Peace!
Hail the Sun of Righteousness!
Light and life to all He brings
Risen with healing in His wings

Mild He lays His glory by
Born that man no more may die
Born to raise the sons of earth
Born to give them second birth

Hark! The herald angels sing
"Glory to the new-born king"

Hark! The herald angels sing
"Glory to the new-born king
Peace on earth and mercy mild
God and sinners reconciled"

Joyful all ye nations rise
Join the triumph of the skies
With angelic host proclaim
"Christ is born in Bethlehem"

Hark! The herald angels sing
"Glory to the new-born king"

"Glory to the new-born king"`
    },
    {
        id: 2,
        title: "Deck the Halls",
        lyrics: `Deck the halls with boughs of holly,
Fa-la-la-la-la, la-la-la-la.

'Tis the season to be jolly,
Fa-la-la-la-la, la-la-la-la.`
    },
    {
        id: 3,
        title: "Silent Night",
        lyrics: `Silent night, holy night,
All is calm, all is bright.

Round yon Virgin Mother and Child,
Holy Infant so tender and mild.`
    },
    {
        id: 4,
        title: "Joy to the World",
        lyrics: `Joy to the world, the Lord is come!
Let earth receive her King.

Let every heart prepare Him room,
And heaven and nature sing.`
    }
];

// Display all song titles
function displaySongs() {
    const list = document.getElementById("songList");
    list.innerHTML = "";

    songs.forEach(song => {
        const button = document.createElement("button");
        button.className = "song-item";
        button.textContent =
            String(song.id).padStart(2, "0") + "  |  " + song.title;

        button.addEventListener("click", () => openSong(song.id));
        list.appendChild(button);
    });
}

// Open selected song
function openSong(id) {
    const song = songs.find(item => item.id === id);
    if (!song) return;

    document.getElementById("homePage").hidden = true;
    document.getElementById("lyricsPage").hidden = false;

    document.getElementById("selectedTitle").textContent = song.title;
    document.getElementById("selectedLyrics").textContent = song.lyrics;

    window.scrollTo(0, 0);
}

// Return to song list
function goHome() {
    document.getElementById("lyricsPage").hidden = true;
    document.getElementById("homePage").hidden = false;
    window.scrollTo(0, 0);
}

// Print or save selected song as PDF
function downloadPDF() {
    window.print();
}

// Falling snow
const snowLayer = document.getElementById("snowLayer");

function createSnow() {
    const snow = document.createElement("span");
    snow.className = "snowflake";
    snow.textContent = ["❄", "❅", "❆"][
        Math.floor(Math.random() * 3)
    ];

    snow.style.left = Math.random() * 100 + "vw";
    snow.style.fontSize = (9 + Math.random() * 12) + "px";

    const duration = 8 + Math.random() * 8;
    snow.style.animationDuration = duration + "s";

    snowLayer.appendChild(snow);

    setTimeout(() => snow.remove(), duration * 1000);
}

// Start snow animation
setInterval(createSnow, 500);

// Start website
displaySongs();
