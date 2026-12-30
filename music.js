// Music for the session player, from Spotify's embedded player. Nothing loads
// from Spotify until the first tap on Music.
const PLAYLISTS = {
  upbeat: "37i9dQZF1DX70RN3TfWWJh",
  calm: "37i9dQZF1DWZqd5JICZI0u",
};

const music = { id: null, loaded: null, controller: null, asked: false, wanted: false, playing: false };

function drawMusic() {
  const button = part("music");
  button.textContent = music.playing ? "Pause music" : "Play music";
}

// Called when a session opens; keeps the playlist if it is the same one.
function setMusic(group) {
  music.id = PLAYLISTS[group.music || "upbeat"];
  part("spotify").href = `https://open.spotify.com/playlist/${music.id}`;
  drawMusic();
}

function loadPlaylist() {
  music.loaded = music.id;
  music.controller.loadUri(`spotify:playlist:${music.id}`);
}

function toggleMusic() {
  part("tunes").hidden = false;
  if (!music.asked) return askForSpotify();
  if (!music.controller) return;
  if (music.playing) {
    music.wanted = false;
    return music.controller.pause();
  }
  music.wanted = true;
  if (music.loaded !== music.id) loadPlaylist();
  music.controller.resume();
}

function askForSpotify() {
  music.asked = true;
  music.wanted = true;
  window.onSpotifyIframeApiReady = (api) => {
    music.loaded = music.id;
    api.createController(part("embed"), {
      uri: `spotify:playlist:${music.id}`, width: "100%", height: 80,
    }, (controller) => {
      music.controller = controller;
      controller.addListener("ready", () => {
        if (!music.wanted || !run) return;
        if (music.loaded !== music.id) loadPlaylist();
        controller.play();
      });
      controller.addListener("playback_update", ({ data }) => {
        music.playing = !data.isPaused;
        // Playing can start late, after the session was closed.
        if (music.playing && !run) controller.pause();
        drawMusic();
      });
    });
  };
  const script = document.createElement("script");
  script.src = "https://open.spotify.com/embed/iframe-api/v1";
  script.async = true;
  // Offline or blocked: the Spotify link still works, and a tap tries again.
  script.onerror = () => {
    music.asked = false;
    script.remove();
  };
  document.head.append(script);
}

function stopMusic() {
  music.wanted = false;
  if (music.playing) music.controller.pause();
}

part("music").addEventListener("click", toggleMusic);
