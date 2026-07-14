// --- DOM Elements ---
const audio = document.getElementById('audio');
const playBtn = document.getElementById('play');
const prevBtn = document.getElementById('prev');
const nextBtn = document.getElementById('next');
const title = document.getElementById('title');
const artist = document.getElementById('artist');
const progressBar = document.getElementById('progress-bar');
const volumeBar = document.getElementById('volume-bar');
const currentTimeEl = document.getElementById('current-time');
const durationEl = document.getElementById('duration');
const playlistEl = document.getElementById('playlist');

// --- Song Data ---
// IMPORTANT: Replace the 'src' with actual paths to audio files on your computer/server.
const songs = [
    { title: 'Neon Lights', artist: 'Synthwave Boy', src: 'music/song1.mp3' },
    { title: 'Chill Vibes', artist: 'LoFi Girl', src: 'music/song2.mp3' },
    { title: 'Acoustic Sunrise', artist: 'Guitar Man', src: 'music/song3.mp3' }
];

let songIndex = 0;
let isPlaying = false;

// --- Initialize Player ---
function loadSong(song) {
    title.innerText = song.title;
    artist.innerText = song.artist;
    audio.src = song.src;
    renderPlaylist();
}

// --- Playback Controls ---
function playSong() {
    isPlaying = true;
    playBtn.innerText = '⏸'; // Change to pause icon
    audio.play();
}

function pauseSong() {
    isPlaying = false;
    playBtn.innerText = '▶'; // Change to play icon
    audio.pause();
}

function prevSong() {
    songIndex--;
    if (songIndex < 0) {
        songIndex = songs.length - 1; // Loop back to last song
    }
    loadSong(songs[songIndex]);
    playSong();
}

function nextSong() {
    songIndex++;
    if (songIndex > songs.length - 1) {
        songIndex = 0; // Loop back to first song
    }
    loadSong(songs[songIndex]);
    playSong();
}

// --- Progress Bar & Timers ---
function updateProgress(e) {
    const { duration, currentTime } = e.srcElement;
    
    // Update progress bar width/value
    const progressPercent = (currentTime / duration) * 100;
    progressBar.value = progressPercent || 0;

    // Calculate display for current time
    let currentMinutes = Math.floor(currentTime / 60);
    let currentSeconds = Math.floor(currentTime % 60);
    if (currentSeconds < 10) currentSeconds = `0${currentSeconds}`;
    currentTimeEl.innerText = `${currentMinutes}:${currentSeconds}`;

    // Calculate display for total duration
    if (duration) {
        let durationMinutes = Math.floor(duration / 60);
        let durationSeconds = Math.floor(duration % 60);
        if (durationSeconds < 10) durationSeconds = `0${durationSeconds}`;
        durationEl.innerText = `${durationMinutes}:${durationSeconds}`;
    }
}

function setProgress(e) {
    const value = e.target.value;
    const duration = audio.duration;
    audio.currentTime = (value / 100) * duration;
}

function setVolume(e) {
    audio.volume = e.target.value;
}

// --- BONUS: Playlist Features ---
function renderPlaylist() {
    playlistEl.innerHTML = '';
    songs.forEach((song, index) => {
        const li = document.createElement('li');
        li.innerText = `${song.title} - ${song.artist}`;
        
        // Highlight currently playing song
        if (index === songIndex) li.classList.add('active');
        
        // Click to play specific song
        li.addEventListener('click', () => {
            songIndex = index;
            loadSong(songs[songIndex]);
            playSong();
        });
        
        playlistEl.appendChild(li);
    });
}

// --- Event Listeners ---
playBtn.addEventListener('click', () => isPlaying ? pauseSong() : playSong());
prevBtn.addEventListener('click', prevSong);
nextBtn.addEventListener('click', nextSong);

audio.addEventListener('timeupdate', updateProgress);
progressBar.addEventListener('input', setProgress);
volumeBar.addEventListener('input', setVolume);

// BONUS: Autoplay next song when current song ends
audio.addEventListener('ended', nextSong);

// Initial Load
loadSong(songs[songIndex]);