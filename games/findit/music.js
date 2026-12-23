/* Music starts off. The button plays the songs in songs.json in a random order.
   To change the music, edit songs.json: each song needs a title, an artist and a url. */
export function setupMusic(button, say) {
  const audio = new Audio();
  audio.preload = "none";
  audio.volume = .5;
  let songs = null, queue = [], on = false, fails = 0;

  function show() {
    button.setAttribute("aria-pressed", String(on));
    button.title = on ? "Turn music off" : "Turn music on";
  }
  function stop(message) {
    on = false; audio.pause(); show();
    if (message) say(message, 4000);
  }
  function next() {
    if (!queue.length) {
      queue = songs.slice();
      for (let i = queue.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [queue[i], queue[j]] = [queue[j], queue[i]];
      }
      // A fresh shuffle should not open with the song that just ended.
      if (queue.length > 1 && queue.at(-1).url === audio.src) queue.unshift(queue.pop());
    }
    const song = queue.pop();
    audio.src = song.url;
    audio.dataset.name = `${song.title} by ${song.artist}`;
    play();
  }
  function play() {
    audio.play().catch(e => {
      // Songs that fail to load are handled by the error event below.
      if (e.name === "NotAllowedError") stop("Tap the speaker again to start the music.");
    });
  }

  audio.addEventListener("playing", () => { fails = 0; });
  audio.addEventListener("loadedmetadata", () => { if (on) say(`Now playing: ${audio.dataset.name}`, 3500); });
  audio.addEventListener("ended", () => { if (on) next(); });
  audio.addEventListener("error", () => {
    if (!on) return;
    if (++fails < Math.min(4, songs.length)) next();
    else { audio.removeAttribute("src"); fails = 0; stop("The music isn't loading right now."); }
  });
  document.addEventListener("visibilitychange", () => {
    if (!on || !audio.src) return;
    if (document.hidden) audio.pause(); else play();
  });

  button.addEventListener("click", () => {
    if (on) return stop();
    on = true; show();
    if (audio.src) play(); else if (songs) next();
  });

  fetch("songs.json").then(r => { if (!r.ok) throw new Error(r.status); return r.json(); }).then(list => {
    songs = list;
    if (!songs.length) button.hidden = true;
    else if (on) next();
  }).catch(() => { on = false; button.hidden = true; });
}
