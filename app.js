(async function(){
  // --- DOM Elements ---
  const playBtn = document.getElementById('play-btn');
  const iconPlay = document.getElementById('icon-play');
  const iconPause = document.getElementById('icon-pause');
  
  const skipBtn = document.getElementById('skip-btn');
  const submitBtn = document.getElementById('submit-btn');
  const guessInput = document.getElementById('guess-input');
  const dropdown = document.getElementById('dropdown');
  const historyContainer = document.getElementById('guess-history-container');
  const errorMsg = document.getElementById('error-msg');
  
  const progressFill = document.getElementById('progress-fill');
  const progressUnlocked = document.getElementById('progress-unlocked');
  const currentTimeText = document.getElementById('current-time');
  const maxDurationText = document.getElementById('max-duration');
  
  const gameUI = document.getElementById('game-ui');
  const resultUI = document.getElementById('result-ui');
  const resultHeader = document.getElementById('result-header');
  const resultSummary = document.getElementById('result-summary');
  
  const coverImg = document.getElementById('cover-img');
  const coverVideo = document.getElementById('cover-video');
  
  const songTitle = document.getElementById('song-title');
  const songArtist = document.getElementById('song-artist');
  const songAlbum = document.getElementById('song-album');
  const playAgainBtn = document.getElementById('play-again-btn');

  // --- Game Constants ---
  const SNIPPET_STEPS = [1, 2, 4, 7, 11, 16]; 
  const MAX_ATTEMPTS = 6;

  // --- Album Art Mapping (Updated with provided Links) ---
  const ALBUM_MEDIA = {
    "Man’s Best Friend": { type: 'video', src: 'https://mvod.itunes.apple.com/itunes-assets/HLSVideo211/v4/4e/d8/ea/4ed8eab1-51bd-a5cd-2bed-000c347419ed/P1173787943_Anull_video_gr280_sdr_1080x1080-.mp4' },
"emails i can't send": { type: 'video', src: 'https://mvod.itunes.apple.com/itunes-assets/HLSMusic112/v4/a2/53/2c/a2532c23-7c9d-9e91-2ed8-a634352bcdf8/P476477099_Anull_video_gr290_sdr_1080x1080_-.mp4' },
"Short n' Sweet": { type: 'video', src: 'https://mvod.itunes.apple.com/itunes-assets/HLSVideo221/v4/4d/20/49/4d2049b0-0e35-f924-0cfb-91c64e559974/P899570426_Anull_video_gr280_sdr_1080x1080-.mp4' },
    "Short n' Sweet (Deluxe)": { type: 'video', src: 'https://mvod.itunes.apple.com/itunes-assets/HLSVideo211/v4/73/0b/17/730b17f8-83c4-f873-1b4f-898c1bffa6d3/P1000007769_Anull_video_gr280_sdr_1080x1080-.mp4' },
"Almost Love": { type: 'image', src: 'https://is1-ssl.mzstatic.com/image/thumb/Music118/v4/b8/69/3d/b8693d89-3de5-bd12-ff51-5be444ed01f9/00050087403942.rgb.jpg/1000x1000bb.jpg' },
"Espresso": { type: 'image', src: 'https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/cb/64/8c/cb648cf7-e7bb-bd00-efe0-d744312c29a8/24UMGIM32304.rgb.jpg/1000x1000bb.jpg' },
"Manchild": { type: 'image', src: 'https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/b7/50/a3/b750a392-cfaa-bedc-7d81-cf7a1718e960/25UMGIM76990.rgb.jpg/1000x1000bb.jpg' },
"Please Please Please": { type: 'image', src: 'https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/6f/6b/34/6f6b34e2-8404-f0d9-1bf8-f9bf163f4d6a/24UMGIM67555.rgb.jpg/1000x1000bb.jpg' },
"A Nonsense Christmas": { type: 'image', src: 'https://is1-ssl.mzstatic.com/image/thumb/Music122/v4/31/b5/25/31b525da-43ea-164e-3a6a-92dd263e731b/22UM1IM40473.rgb.jpg/1000x1000bb.jpg' },
"Fast Times": { type: 'image', src: 'https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/d6/1f/87/d61f87a3-062c-87e9-4956-e111cbc5eaae/22UMGIM07029.rgb.jpg/1000x1000bb.jpg' },
"skinny dipping": { type: 'image', src: 'https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/5d/ae/99/5dae99cf-7440-de50-e792-5acfca6e43a1/21UMGIM80668.rgb.jpg/1000x1000bb.jpg' },
    "emails i can’t send fwd:": { type: 'image', src: 'https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/c4/7e/22/c47e22bf-0d2b-e211-815c-39c41428c6a4/23UMGIM16392.rgb.jpg/1000x1000bb.jpg' },
"fruitcake": { type: 'image', src: 'https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/d3/c0/20/d3c02098-76d0-e40f-0217-157620f9a6d8/23UM1IM32723.rgb.jpg/1000x1000bb.jpg' },
    "Singular Act II": { type: 'image', src: 'https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/4b/ed/7a/4bed7ad0-8708-f567-dc7f-dcffddab196e/19UMGIM48299.rgb.jpg/1000x1000bb.jpg' },
    "Singular Act I": { type: 'image', src: 'https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/4f/4f/21/4f4f216a-7bb1-cf55-72a6-a14dc70cf14e/00050087405274.rgb.jpg/1000x1000bb.jpg' },
    "EVOLution": { type: 'image', src: 'https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/19/f1/5a/19f15a1d-90f6-94a4-bc89-0f11f646f787/00050087351335.rgb.jpg/1000x1000bb.jpg' },
"Silver Nights": { type: 'image', src: 'https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/e2/71/85/e27185e3-4162-a5e6-20b7-e2d006b4972d/00050087319595.rgb.jpg/1000x1000bb.jpg' },
"Christmas the Whole Year Round": { type: 'image', src: 'https://is1-ssl.mzstatic.com/image/thumb/Music128/v4/8a/08/5c/8a085cc5-97b3-1693-c09a-ee5be6ae8b94/00050087339135.rgb.jpg/1000x1000bb.jpg' },
"Smoke and Fire": { type: 'image', src: 'https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/b1/06/2f/b1062f35-b84b-fb74-e2e5-5d9e2e006b3d/00050087343835.rgb.jpg/1000x1000bb.jpg' },
"Why": { type: 'image', src: 'https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/03/30/9e/03309ee0-dd2f-1665-5d25-3d0427a9853b/00050087373733.rgb.jpg/1000x1000bb.jpg' },
"Alien": { type: 'image', src: 'https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/e5/98/e6/e598e6e3-b08c-e1e9-9be4-cc713863de87/00050087388492.rgb.jpg/1000x1000bb.jpg' },
"Honeymoon Fades": { type: 'image', src: 'https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/ae/7a/a8/ae7aa896-79f1-5e03-3727-cbdcce068c38/20UMGIM05946.rgb.jpg/1000x1000bb.jpg' },
"Let Me Move You (From the Netflix film Work It)": { type: 'image', src: 'https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/4b/f2/ae/4bf2aed6-df90-9258-b8ec-0af200e7be0d/20UMGIM58306.rgb.jpg/1000x1000bb.jpg' },
    "Skin": { type: 'image', src: 'https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/42/aa/46/42aa4685-c952-8847-32fc-6cb82e5c4d5a/21UMGIM04868.rgb.jpg/1000x1000bb.jpg' },
    "Eyes Wide Open": { type: 'image', src: 'https://is1-ssl.mzstatic.com/image/thumb/Music128/v4/3b/74/89/3b7489e1-9226-b439-faab-25db58825b61/00050087323424.rgb.jpg/1000x1000bb.jpg' }
  };

  // --- State Variables ---
  let songs = [];
  let currentSong = null;
  let audio = new Audio();
  let attempt = 0;
  let currentSnippetLimit = SNIPPET_STEPS[0];
  let isGameOver = false;
  let isPlaying = false;
  let animationFrameId; 
  let guessHistoryLog = []; 

  // --- Helpers ---
  function normalize(str) {
    return str.toLowerCase().replace(/[^a-z0-9]/g, '');
  }

  function fmt(s) {
    if(isNaN(s)) return "0:00";
    const m = Math.floor(s / 60);
    const sec = Math.floor(s % 60);
    return `${m}:${sec < 10 ? '0' : ''}${sec}`;
  }

// --- Initialization ---
  async function init() {
    try {
      // CHANGED: Fetch the static JSON file instead of the API
      const res = await fetch('./songs.json');
      songs = await res.json();
      
      if(!songs || songs.length === 0) {
        alert("No songs found! Make sure songs.json exists.");
        return;
      }
      startNewGame();
    } catch(e) {
      console.error("Error loading songs:", e);
      alert("Could not load song data.");
    }
  }

  async function startNewGame() {
    attempt = 0;
    currentSnippetLimit = SNIPPET_STEPS[0];
    isGameOver = false;
    isPlaying = false;
    guessHistoryLog = [];
    cancelAnimationFrame(animationFrameId);
    
    // CHANGED: Pick random song Client-Side
    const idx = Math.floor(Math.random() * songs.length);
    currentSong = songs[idx];

    // Preload Logic
    const mediaInfo = ALBUM_MEDIA[currentSong.album];
    if (mediaInfo && mediaInfo.type === 'image') {
      const img = new Image();
      img.src = mediaInfo.src;
    } 

    if(audio) { audio.pause(); audio.src = ""; }
    
    // CHANGED: Point to the local 'songs' folder
    // encodeURIComponent handles spaces in filenames
    audio = new Audio('./songs/' + encodeURIComponent(currentSong.filename));
    
    audio.preload = 'auto';
    audio.addEventListener('timeupdate', checkTimeLimit);
    audio.addEventListener('ended', stopPlaying);
    audio.addEventListener('pause', stopPlaying);
    audio.addEventListener('play', () => { 
      isPlaying = true; 
      updatePlayIcon(); 
      animateProgress();
    });

    // UI Reset
    guessInput.value = '';
    guessInput.disabled = false;
    
    gameUI.classList.remove('hidden');
    resultUI.classList.add('hidden');
    historyContainer.classList.remove('hidden'); 
    
    playBtn.classList.remove('pulse-ring');
    errorMsg.style.opacity = '0';
    
    coverImg.classList.add('hidden');
    coverVideo.classList.add('hidden');
    coverVideo.pause();
    coverVideo.src = ""; 

    renderHistoryBoxes();
    updateTimelineUI();
  }

  // --- Audio Logic ---
  function toggleAudio() {
    if (isPlaying) {
      audio.pause();
    } else {
      if (audio.currentTime >= currentSnippetLimit && !isGameOver) audio.currentTime = 0;
      if (audio.currentTime >= audio.duration) audio.currentTime = 0;
      audio.play().catch(e => console.warn(e));
    }
  }

  function stopPlaying() {
    isPlaying = false;
    updatePlayIcon();
    cancelAnimationFrame(animationFrameId);
  }

  function updatePlayIcon() {
    if(isPlaying) {
      iconPlay.classList.add('hidden');
      iconPause.classList.remove('hidden');
      playBtn.classList.add('pulse-ring');
    } else {
      iconPlay.classList.remove('hidden');
      iconPause.classList.add('hidden');
      playBtn.classList.remove('pulse-ring');
    }
  }

  function checkTimeLimit() {
    if (!isGameOver && audio.currentTime >= currentSnippetLimit) {
      audio.pause();
      audio.currentTime = 0;
      stopPlaying();
      progressFill.style.width = '100%';
      currentTimeText.textContent = fmt(currentSnippetLimit);
    }
  }

  function animateProgress() {
    if(!isPlaying) return;
    const cur = audio.currentTime;
    const maxTime = isGameOver ? (audio.duration || currentSong.duration) : currentSnippetLimit;
    let pct = (cur / maxTime) * 100;
    if(pct > 100) pct = 100;
    progressFill.style.width = `${pct}%`;
    currentTimeText.textContent = fmt(cur);
    animationFrameId = requestAnimationFrame(animateProgress);
  }

  function updateTimelineUI() {
    if (isGameOver) {
      progressUnlocked.style.width = '100%';
      maxDurationText.textContent = fmt(audio.duration || currentSong.duration);
    } else {
      progressUnlocked.style.width = '100%';
      progressFill.style.width = '0%';
      maxDurationText.textContent = fmt(currentSnippetLimit);
      currentTimeText.textContent = "0:00";
    }
  }

  // --- Game Logic ---
  function skip() {
    showError('');
    recordAction('skip', "SKIPPED", false);
    advanceTurn();
  }

  function submitGuess() {
    showError('');
    const val = guessInput.value.trim();
    if (!val) return;

    const cleanInput = normalize(val);
    const validSong = songs.find(s => normalize(s.title) === cleanInput);

    if (!validSong) {
      showError("That song isn't in the list! Try searching.");
      return;
    }

    if (normalize(currentSong.title) === cleanInput) {
      recordAction('guess', validSong.title, true);
      winGame();
    } else {
      recordAction('guess', validSong.title, false);
      advanceTurn();
    }
    guessInput.value = "";
    dropdown.classList.add('hidden');
  }

  function recordAction(type, value, correct) {
    guessHistoryLog.push({ type, value, correct });
    const box = document.getElementById(`history-${attempt}`);
    if(box) {
      box.textContent = value;
      box.classList.remove('border-black/20', 'text-black', 'bg-[#EBE0CF]/50');
      
      if (correct) {
        box.classList.add('bg-[#4A7C59]', 'border-[#4A7C59]', 'text-[#EBE0CF]'); // Green
      } else if (type === 'skip') {
        box.classList.add('bg-gray-600', 'border-gray-600', 'text-[#EBE0CF]'); // Gray
      } else {
        box.classList.add('bg-[#8B3A3A]', 'border-[#8B3A3A]', 'text-[#EBE0CF]'); // Red
      }
    }
  }

  function advanceTurn() {
    attempt++;
    if (attempt >= MAX_ATTEMPTS) {
      loseGame();
    } else {
      currentSnippetLimit = SNIPPET_STEPS[attempt];
      updateTimelineUI();
    }
  }

  function winGame() {
    finishGame(true);
  }

  function loseGame() {
    finishGame(false);
  }

  function finishGame(won) {
    isGameOver = true;
    
    // Switch UIs
    gameUI.classList.add('hidden');
    historyContainer.classList.add('hidden'); 
    
    resultUI.classList.remove('hidden');

    // 1. Set Header
    resultHeader.textContent = won ? "CORRECT!" : "GAME OVER";
    resultHeader.className = won 
      ? "text-4xl font-bold tracking-widest uppercase border-b-2 border-green-800 text-green-900 pb-2 mb-2 w-full"
      : "text-4xl font-bold tracking-widest uppercase border-b-2 border-red-800 text-red-900 pb-2 mb-2 w-full";

    // 2. Metadata
    songTitle.textContent = currentSong.title;
    songArtist.textContent = currentSong.artist || "Sabrina Carpenter";
    songAlbum.textContent = currentSong.album || "";

    // 3. Album Art / Video Logic
    const albumName = currentSong.album;
    const mediaInfo = ALBUM_MEDIA[albumName] || { type: 'image', src: currentSong.cover };

    if (mediaInfo.type === 'video') {
      coverVideo.src = mediaInfo.src;
      coverVideo.classList.remove('hidden');
      coverImg.classList.add('hidden');
      // Video is muted and loops by default in HTML, we just trigger play
      coverVideo.play().catch(e => console.log("Autoplay blocked", e));
    } else {
      coverImg.src = mediaInfo.src || currentSong.cover || ""; 
      coverImg.classList.remove('hidden');
      coverVideo.classList.add('hidden');
      coverVideo.pause();
    }

    // 4. Generate Story Summary
    resultSummary.innerHTML = generateStory();

    updateTimelineUI();
    if(won) audio.play();
  }

  function generateStory() {
    if (guessHistoryLog.length === 0) return "You didn't make any guesses.";

    let story = "";
    
    guessHistoryLog.forEach((entry, index) => {
      const step = index + 1;
      let sentence = "";
      
      if (entry.correct) {
        if (index === 0) {
          sentence = `Incredible! You guessed <strong>${entry.value}</strong> immediately on the first try.`;
        } else {
          sentence = `Finally, on attempt ${step}, you correctly guessed <strong>${entry.value}</strong>.`;
        }
      } else if (entry.type === 'skip') {
        sentence = `Attempt ${step}: You skipped to hear more of the song.`;
      } else {
        sentence = `Attempt ${step}: You guessed <strong>${entry.value}</strong>, but that wasn't it.`;
      }

      story += `<p class="mb-2 last:mb-0">${sentence}</p>`;
    });

    if (!guessHistoryLog[guessHistoryLog.length-1].correct && guessHistoryLog.length === MAX_ATTEMPTS) {
      story += `<p class="mt-2 font-bold text-red-800">Unfortunately, you ran out of guesses.</p>`;
    }

    return story;
  }

  function showError(msg) {
    if(!msg) {
      errorMsg.style.opacity = '0';
    } else {
      errorMsg.textContent = msg;
      errorMsg.style.opacity = '1';
      guessInput.classList.add('border-red-500');
      setTimeout(() => guessInput.classList.remove('border-red-500'), 500);
    }
  }

  function renderHistoryBoxes() {
    historyContainer.innerHTML = '';
    for(let i=0; i<MAX_ATTEMPTS; i++) {
      const box = document.createElement('div');
      box.className = "h-12 border-2 border-black/20 bg-[#EBE0CF]/50 flex items-center px-4 text-xl font-bold uppercase tracking-wide text-black transition-all";
      box.id = `history-${i}`;
      historyContainer.appendChild(box);
    }
  }

  // --- Dropdown Search ---
  guessInput.addEventListener('input', () => {
    showError('');
    const raw = guessInput.value;
    const clean = normalize(raw);
    dropdown.innerHTML = '';
    
    if (!clean) { dropdown.classList.add('hidden'); return; }

    const matches = songs.filter(s => normalize(s.title).includes(clean));
    
    if(matches.length === 0) {
      dropdown.classList.add('hidden'); 
      return;
    }

    matches.slice(0, 10).forEach(song => {
      const div = document.createElement('div');
      div.className = "p-3 hover:bg-black hover:text-[#EBE0CF] cursor-pointer border-b border-black/10 last:border-0 flex justify-between items-center transition-colors";
      div.innerHTML = `
        <span class="font-bold uppercase">${song.title}</span> 
        <span class="text-xs opacity-70 uppercase tracking-wide">${song.artist}</span>
      `;
      div.onclick = () => {
        guessInput.value = song.title;
        dropdown.classList.add('hidden');
      };
      dropdown.appendChild(div);
    });
    dropdown.classList.remove('hidden');
  });

  // --- Event Listeners ---
  playBtn.addEventListener('click', toggleAudio);
  skipBtn.addEventListener('click', skip);
  submitBtn.addEventListener('click', submitGuess);
  playAgainBtn.addEventListener('click', startNewGame);

  guessInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      submitGuess();
      dropdown.classList.add('hidden');
    }
  });
  
  document.addEventListener('click', (e) => {
    if(!guessInput.contains(e.target) && !dropdown.contains(e.target)){
      dropdown.classList.add('hidden');
    }
  });

  init();
})();