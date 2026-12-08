// ==========================================
// CHRISTMAS SONGS
// ==========================================

const songs = [
    {
        id: 1,
        title: "Sthothrinchedanu Nenu",
        lyrics: `Sthothrinchedanu nenu
Sthothrincheda deva sundara Yesu rajuni
sthothrincheda

Deva sundara yesu rajuni sthothrincheda

1. Nara roopi ayina vaanin sthothrincheda(2)
Moksha dwaramu therachina vaanin
sthothrincheda(2)

2. Shaapa keedu theerchina vaanin
sthothrincheda(2)
Mammu kaachu vaani vancha thoda
sthothrincheda(2)

3. Kanya mariya thanayuni sthothrincheda(2)
Vache Messiah nu manasara sthothrincheda(2)

Sthothrinchedanu nenu sthothrincheda
Deva sundara Yesu rajuni sthothrincheda(2)`
    },

    {
        id: 2,
        title: "Raare Choothamu Rajasuthuni",
        lyrics: `రారే చూతము రాజసుతుని
రేయి జనన మాయెను (2)
రాజులకు రారాజ మెస్సయ్యా (2)
రాజితంబగు తేజమదిగో (2) ||రారే||

1.దూత గణములన్ దేరి చూడరే
   దైవ వాక్కులన్ దెల్వగా (2)
దేవుడే మన దీనరూపున (2)
ధరణి కరిగె-నీ దినమున (2) ||రారే||
2. బాలు-డడుగు వేల సూర్యుల
   బోలు సద్గుణ శీలుడు (2)
బాల బాలిక బాలవృద్ధుల (2)
నేల గల్గిన నాథుడు (2) ||రారే||`
    },

    {
        id: 3,
        title: "Hark! The Herald Angels Sing",
        lyrics: `Hark! the herald angels sing
"Glory to the new born King
Peace on earth, and mercy mild
God and sinners reconciled!"

Joyful, all ye nations rise
Join the triumph of the skies
With angelic host proclaim
"Christ is born in Bethlehem!"

Hark! the herald angels sing
"Glory to the new born King!"`
    },

    {
        id: 4,
        title: "Thara Velisindi Aa Ningilo",
        lyrics: `తార వెలిసింది ఆ నింగిలో ధరణి మురిసింది
దూత వచ్చింది సువార్తను మాకు తెలిపింది (2)
రాజలకు రాజ పుట్టాడని
యూదుల రాజ ఉదయించాడని (2) ||తార||
1. మందను విడచి మమ్మును మరచి
మేమంతా కలిసి వెళ్ళాములే
ఆ ఊరిలో ఆ పాకలో
స్తుతి గానాలు పాడాములే (2)
సంతోషమే ఇక సంబరమే
లోక రక్షణ ఆనందమే
స్తోత్రార్పణే మా రారాజకే
ఇది క్రిస్మస్ ఆర్భాటమే ||తార||
2. బంగారమును సాంబ్రాణియు
బోళంబును తెచ్చాములే
ఆ యింటిలో మా కంటితో
నిను కనులారా గాంచాములే (2)
మా ఇమ్మానుయేలువు నీవేనని
నిను మనసారా కొలిచాములే
మా యూదుల రాజువు నీవేనని
నిను ఘనపరచి పొగిడాములే ||తార||`
    },

    {
        id: 5,
        title: "Shor Duniya Mein Yeh Ho Gaya",
        lyrics: `Shor Duniya Mein Yeh Ho Gaya
Shor Duniya Mein Yeh Ho Gaya
Aaj Paida Masih Ho Gaya
Aaj Paida Masih Ho Gaya

Verse 1:

Gadariye Raat Mein Bhedon Ko Charathe The (4)
Doot Sandesh Unhe Degaya (2)
Aaj Paida Masih Ho Gaya
Aaj Paida Masih Ho Gaya

Verse 2:

Swarg Jhum Jhum Karke Yeh Gatha Tha (4)
Sare Duniya Ka Nur Aagaya (2)
Aaj Paida Masih Ho Gaya
Aaj Paida Masih Ho Gaya ||Shor Duniya||`
    },

    {
        id: 6,
        title: "Oranna Oranna",
        lyrics: `ఓరన్న... ఓరన్న
యేసుకు సాటి వేరే లేరన్న... లేరన్న
యేసే ఆ దైవం చూడన్నా... చూడన్నా ||ఓరన్న||
యేసే ఆ దైవం చూడన్నా
1.చరిత్రలోనికి వచ్చాడన్నా – వచ్చాడన్నా
పవిత్ర జీవం తెచ్చాడన్నా – తెచ్చాడన్నా (2)
అద్వితీయుడు ఆదిదేవుడు
ఆదరించును ఆదుకొనును (2) ||ఓరన్న||
2.పరమును విడచి వచ్చాడన్నా – వచ్చాడన్నా
నరులలో నరుడై పుట్టాడన్నా – పుట్టాడన్నా (2)
పరిశుద్ధుడు పావనుడు
ప్రేమించెను ప్రాణమిచ్చెను (2) ||ఓరన్న||
3.సిలువలో ప్రాణం పెట్టాడన్నా – పెట్టాడన్నా
మరణం గెలిచి లేచాడన్నా – లేచాడన్నా (2)
మహిమ ప్రభూ మృత్యుంజయుడు
క్షమియించును జయమిచ్చును (2) ||ఓరన్న||`
    },

    {
        id: 7,
        title: "Joy to the World",
        lyrics: `Joy to the world! The Lord is come
Let earth receive her King
Let every heart prepare Him room
And heaven and nature sing
And heaven and nature sing
And heaven, and heaven, and nature sing

Joy to the Earth! The Saviour reigns
Let men their songs employ

While fields and floods, rocks, hills, and plains
Repeat the sounding joy
Repeat the sounding joy
Repeat, repeat, the sounding joy

He rules the world with truth and grace
And makes the nations prove
The glories of His righteousness
And wonders of His love
And wonders of His love
And wonders, wonders, of His love!`
    },

    {
        id: 8,
        title: "Sun Lo Mere Bhaiyon / Behno",
        lyrics: `Sun lo mere/meri bhaiyon/behno
Masiha mera, duniya mein aaya

Verse 1:

Duniya mein aaya, mukthi ko laaya,
Papi ko aan bachaaya,
Bachaane Yeshu, duniya mein aaya,

CHORUS:

Jashan manao jashan manao
Aaj Yeshu mei jashan manao (2)

Verse 2:

Andho ko aankhe, gungo ko boli, bahron ko
shabd sunaaya
Sunane Yeshu, duniya mein aaya

Verse 3:

Jab ham gunaah mein, pade hue the, adbhut
prem dikhaaya
Dikhaane Yeshu, duniya mein aaya

Verse 4:

Duniya ki khaatir, kroos par chadh ke, apna hi
rakth bahaaya
Bahaane Yeshu, duniya mein aaya

Verse 5:

Jo koi us par vishwas laaya,
Usko masih ne bachaaya
Bachaane Yeshu duniya mein aaya

Sun lo mere /meri bhaiyon/behno
Masiha mera, duniya mein aaya,
Jashan manao jashan manao
Aaj Yeshu mei jashan manao`
    },

    {
        id: 9,
        title: "Velasenule Gaganaana Thoorputhara",
        lyrics: `వెలసెనులే గగనాన తూర్పుతార – నిశీధిరేయి జాములో
కురిసెనులే జగాన ప్రేమధార – రక్షకుడేసు జన్మలో
క్రిస్మస్ కాంతులే లోకాన వెలిగెనే – ప్రభుయేసే జన్మించగా
కన్యకు పుట్టేనేడు పరిశుద్ధుడే – దీనులు ధన్యులాయెనే
“ శుభవార్త దూతదెల్వగ – ఆ గొల్లలే గంతులేసేనే
లోకాన రక్షణానందమే – పరలోకానా సంగీతమాయెనే ”
1.జగాలనేలే జయశీలుడేసే – జీవాధిపతిగా జనియించెనే
శరీరధార్పై పరిశుద్ధుడేసే – పశుశాలలోన పవళించెనే
జయగీతం పాడి – కీర్తించి కొనియాడెదము
2.మా పాపభారం భరియించెనే – మా దుఃఖి దోషం తొలగించెనే
మన్నించి మమ్ము క్షమియించెనే – కరుణించి మాపై కృపచూపునే
మనసున్న మహారాజై – మా మదిలో ఉదయించెనే`
    },

    {
        id: 10,
        title: "Ra Randi Janulaara",
        lyrics: `Na na na na na....

1- Ra randi janulaara
Manam bethalem podhaama
Yudhula raaju janminchinaadu
ve vega velludhama
Janma thariyimpa tharaludhama

Sarvonnatha sthalamulalo na
devuniki mahima amen amen
Aayanaku ishtulayina variki
samaadhaanamellappudu
||Ra randi janulaara||

Na na na na na....

2- Puttadandoi puttadandoi mana Yesu
rakshakudu puttadandoi (2)
Yesu manala premisthu puttadandoi
mana paapamu koraku puttaadandoi(2)
Yesu ni cherchuko rakshakuni ga enchuko(2)

3- Paadudi geethamulu halleluya
Meetudi naadhamulu halleluya
Paapa rahithudu halleluya
Paapa vinaashakudu halleluya

aakasamuna vintha golipenu
adhbuta thaaranu gaanchiri (2)
payaninchiri gnyanulu prabhu jaadaku`
    }
];


// ==========================================
// DISPLAY ALL SONG TITLES
// ==========================================

function displaySongs() {
    const list = document.getElementById("songList");
    list.innerHTML = "";

    songs.forEach(song => {
        const button = document.createElement("button");

        button.className = "song-item";

        button.textContent =
            String(song.id).padStart(2, "0") +
            "  |  " +
            song.title;

        button.addEventListener("click", () => {
            openSong(song.id);
        });

        list.appendChild(button);
    });
}


// ==========================================
// OPEN SELECTED SONG
// ==========================================

function openSong(id) {
    const song = songs.find(item => item.id === id);

    if (!song) return;

    document.getElementById("homePage").hidden = true;
    document.getElementById("lyricsPage").hidden = false;

    document.getElementById("selectedTitle").textContent =
        song.title;

    document.getElementById("selectedLyrics").textContent =
        song.lyrics;

    window.scrollTo(0, 0);
}


// ==========================================
// RETURN TO SONG LIST
// ==========================================

function goHome() {
    document.getElementById("lyricsPage").hidden = true;
    document.getElementById("homePage").hidden = false;

    window.scrollTo(0, 0);
}


// ==========================================
// PRINT OR SAVE SONG AS PDF
// ==========================================

function downloadPDF() {
    window.print();
}


// ==========================================
// FALLING SNOW ANIMATION
// ==========================================

const snowLayer = document.getElementById("snowLayer");

function createSnow() {
    const snow = document.createElement("span");

    snow.className = "snowflake";

    snow.textContent = ["❄", "❅", "❆"][
        Math.floor(Math.random() * 3)
    ];

    snow.style.left = Math.random() * 100 + "vw";

    snow.style.fontSize =
        (9 + Math.random() * 12) + "px";

    const duration = 8 + Math.random() * 8;

    snow.style.animationDuration = duration + "s";

    snowLayer.appendChild(snow);

    setTimeout(() => {
        snow.remove();
    }, duration * 1000);
}


// ==========================================
// START SNOW ANIMATION
// ==========================================

setInterval(createSnow, 500);


// ==========================================
// START WEBSITE
// ==========================================

displaySongs();
