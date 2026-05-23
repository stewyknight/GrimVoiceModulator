/* ===================================================
   Grim Voice Modulator - Core Audio & UI Controller
   =================================================== */

// 1. PWA Service Worker Registration
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('sw.js')
      .then(reg => console.log('Service Worker registered successfully!', reg.scope))
      .catch(err => console.error('Service Worker registration failed:', err));
  });
}

// 2. Voice Presets Configuration
// Mapped parameters for Tone.js processing nodes
const PRESETS = {
  ork_boss: {
    pitch: -6,
    distortion: 0.5,
    bitcrush: 0,
    delayTime: 0.18,
    delayFeedback: 0.2,
    delayMix: 0.15,
    reverbRoomSize: 0.5,
    reverbMix: 0.35,
    filterType: 'lowpass',
    filterFreq: 800,
    bodyTheme: 'ork_boss'
  },
  ork_brute: {
    pitch: -4,
    distortion: 0.38,
    bitcrush: 0,
    delayTime: 0.12,
    delayFeedback: 0.15,
    delayMix: 0.1,
    reverbRoomSize: 0.4,
    reverbMix: 0.2,
    filterType: 'lowpass',
    filterFreq: 1400,
    bodyTheme: 'ork_brute'
  },
  ork_grunt: {
    pitch: -2,
    distortion: 0.22,
    bitcrush: 0,
    delayTime: 0,
    delayFeedback: 0,
    delayMix: 0,
    reverbRoomSize: 0.3,
    reverbMix: 0.15,
    filterType: 'lowpass',
    filterFreq: 2400,
    bodyTheme: 'ork_grunt'
  },
  goblin_boss: {
    pitch: 7,
    distortion: 0.12,
    bitcrush: 0,
    delayTime: 0.1,
    delayFeedback: 0.25,
    delayMix: 0.2,
    reverbRoomSize: 0.3,
    reverbMix: 0.2,
    filterType: 'highpass',
    filterFreq: 750,
    bodyTheme: 'goblin_boss'
  },
  goblin_soldier: {
    pitch: 10,
    distortion: 0.05,
    bitcrush: 0,
    delayTime: 0,
    delayFeedback: 0,
    delayMix: 0,
    reverbRoomSize: 0.2,
    reverbMix: 0.1,
    filterType: 'highpass',
    filterFreq: 1200,
    bodyTheme: 'goblin_soldier'
  },
  snotling: {
    pitch: 14,
    distortion: 0,
    bitcrush: 0,
    delayTime: 0.06,
    delayFeedback: 0.3,
    delayMix: 0.3,
    reverbRoomSize: 0.15,
    reverbMix: 0.15,
    filterType: 'highpass',
    filterFreq: 1600,
    bodyTheme: 'snotling'
  },
  cave_troll: {
    pitch: -8,
    distortion: 0.45,
    bitcrush: 0,
    delayTime: 0.24,
    delayFeedback: 0.35,
    delayMix: 0.35,
    reverbRoomSize: 0.65,
    reverbMix: 0.45,
    filterType: 'lowpass',
    filterFreq: 650,
    bodyTheme: 'cave_troll'
  },
  ice_troll: {
    pitch: -5,
    distortion: 0.15,
    bitcrush: 0,
    delayTime: 0.32,
    delayFeedback: 0.5,
    delayMix: 0.45,
    reverbRoomSize: 0.75,
    reverbMix: 0.55,
    filterType: 'highpass',
    filterFreq: 250,
    bodyTheme: 'ice_troll'
  },
  rock_troll: {
    pitch: -12,
    distortion: 0.5,
    bitcrush: 4,
    delayTime: 0,
    delayFeedback: 0,
    delayMix: 0,
    reverbRoomSize: 0.4,
    reverbMix: 0.15,
    filterType: 'lowpass',
    filterFreq: 450,
    bodyTheme: 'rock_troll'
  },
  demon: {
    pitch: -9,
    distortion: 0.65,
    bitcrush: 6,
    delayTime: 0.16,
    delayFeedback: 0.4,
    delayMix: 0.4,
    reverbRoomSize: 0.7,
    reverbMix: 0.45,
    filterType: 'lowpass',
    filterFreq: 1600,
    bodyTheme: 'demon'
  },
  ghost: {
    pitch: 2,
    distortion: 0,
    bitcrush: 0,
    delayTime: 0.42,
    delayFeedback: 0.55,
    delayMix: 0.5,
    reverbRoomSize: 0.85,
    reverbMix: 0.7,
    filterType: 'highpass',
    filterFreq: 450,
    bodyTheme: 'ghost'
  },
  automaton: {
    pitch: -3,
    distortion: 0.2,
    bitcrush: 5,
    delayTime: 0.025, // comb filtering robotic delay
    delayFeedback: 0.8,
    delayMix: 0.65,
    reverbRoomSize: 0.4,
    reverbMix: 0.25,
    filterType: 'lowpass',
    filterFreq: 2800,
    bodyTheme: 'automaton'
  },
  skaven: {
    pitch: 8,
    distortion: 0.2,
    bitcrush: 0,
    delayTime: 0.08,
    delayFeedback: 0.2,
    delayMix: 0.25,
    reverbRoomSize: 0.35,
    reverbMix: 0.25,
    filterType: 'highpass',
    filterFreq: 500,
    bodyTheme: 'skaven'
  },
  dwarf: {
    pitch: -2,
    distortion: 0.08,
    bitcrush: 0,
    delayTime: 0,
    delayFeedback: 0,
    delayMix: 0,
    reverbRoomSize: 0.35,
    reverbMix: 0.2,
    filterType: 'lowpass',
    filterFreq: 3200,
    bodyTheme: 'dwarf'
  },
  elf: {
    pitch: 1.5,
    distortion: 0,
    bitcrush: 0,
    delayTime: 0,
    delayFeedback: 0,
    delayMix: 0,
    reverbRoomSize: 0.6,
    reverbMix: 0.35,
    filterType: 'highpass',
    filterFreq: 120,
    bodyTheme: 'elf'
  },
  custom: {
    pitch: 0,
    distortion: 0,
    bitcrush: 0,
    delayTime: 0.25,
    delayFeedback: 0,
    delayMix: 0,
    reverbRoomSize: 0.5,
    reverbMix: 0,
    filterType: 'lowpass',
    filterFreq: 12000,
    bodyTheme: 'custom'
  }
};

// 3. Application State
let activePreset = 'custom';
let isMicActive = false;
let isRecording = false;
let recordingSeconds = 0;
let recordingInterval = null;
let progressInterval = null;

// Audio Node References
let micSource = null;
let filePlayer = null;
let inputGain = null;
let pitchShiftNode = null;
let distortionNode = null;
let bitcrusherNode = null;
let filterNode = null;
let delayNode = null;
let reverbNode = null; // We use Freeverb for fast dynamic updates
let outputGain = null;
let monitorGain = null;
let analyserNode = null;
let recorderNode = null;

// 4. Initialization
window.addEventListener('DOMContentLoaded', () => {
  setupUIEventListeners();
  initVisualizer();
});

// Setup audio nodes (lazy initialized on user interaction)
function initAudio() {
  if (inputGain) return; // Already initialized

  // Base gain nodes
  inputGain = new Tone.Gain(1.0);
  outputGain = new Tone.Gain(1.0);
  monitorGain = new Tone.Gain(1.0);

  // FX Nodes
  pitchShiftNode = new Tone.PitchShift({ pitch: 0, windowSize: 0.05 });
  
  distortionNode = new Tone.Distortion({ distortion: 0, wet: 0 });
  
  bitcrusherNode = new Tone.BitCrusher({ bits: 8, wet: 0 });
  
  filterNode = new Tone.Filter({ type: 'lowpass', frequency: 12000 });
  
  delayNode = new Tone.FeedbackDelay({ delayTime: 0.25, feedback: 0.3, wet: 0 });
  
  reverbNode = new Tone.Freeverb({ roomSize: 0.5, dampening: 1000, wet: 0 });

  // Measurement and Recording Nodes
  analyserNode = new Tone.Analyser('waveform', 256);
  recorderNode = new Tone.Recorder();

  // Connect Audio FX Chain
  inputGain.connect(pitchShiftNode);
  pitchShiftNode.connect(distortionNode);
  distortionNode.connect(bitcrusherNode);
  bitcrusherNode.connect(filterNode);
  filterNode.connect(delayNode);
  delayNode.connect(reverbNode);
  reverbNode.connect(outputGain);

  // Output Routing
  // Output -> Analyser (Always)
  outputGain.connect(analyserNode);
  // Output -> Recorder (Always)
  outputGain.connect(recorderNode);
  // Output -> MonitorGain -> Speakers (Supports Muting)
  outputGain.connect(monitorGain);
  monitorGain.toDestination();

  // Initialize nodes to custom sliders default values
  readSlidersAndTweakNodes();
  
  // Enable record button now that audio is ready
  document.getElementById('btn-record').removeAttribute('disabled');
  updateStatus('Audio system initialized and ready.');
}

// 5. Audio Context Controls
async function startAudioContext() {
  initAudio();
  if (Tone.context.state !== 'running') {
    await Tone.start();
    console.log("Audio Context Started.");
  }
}

// 6. Audio Processors Updates
function tweakNodesFromParams(params) {
  if (!inputGain) return;

  // Set Pitch
  pitchShiftNode.pitch = params.pitch;
  // Dynamically adjust window size: higher pitch shifts sound better with larger windows
  pitchShiftNode.windowSize = Math.abs(params.pitch) > 8 ? 0.08 : 0.04;

  // Set Distortion
  distortionNode.distortion = params.distortion;
  distortionNode.wet.value = params.distortion > 0 ? 0.8 : 0;

  // Set Bitcrusher
  if (params.bitcrush > 0) {
    bitcrusherNode.bits.value = params.bitcrush;
    bitcrusherNode.wet.value = 0.7;
  } else {
    bitcrusherNode.wet.value = 0;
  }

  // Set Filter
  filterNode.type = params.filterType;
  filterNode.frequency.value = params.filterFreq;

  // Set Delay
  delayNode.delayTime.value = params.delayTime;
  delayNode.feedback.value = params.delayFeedback;
  delayNode.wet.value = params.delayMix;

  // Set Reverb
  reverbNode.roomSize.value = params.reverbRoomSize;
  reverbNode.wet.value = params.reverbMix;
}

// Reads sliders and updates nodes directly (for Alchemist/Custom mode)
function readSlidersAndTweakNodes() {
  if (!inputGain) return;

  const pitch = parseInt(document.getElementById('slide-pitch').value);
  const distortion = parseFloat(document.getElementById('slide-distortion').value);
  const bitcrush = parseInt(document.getElementById('slide-bitcrush').value);
  const delayFeedback = parseFloat(document.getElementById('slide-delay-feedback').value);
  const reverbMix = parseFloat(document.getElementById('slide-reverb-mix').value);
  const filterFreq = parseInt(document.getElementById('slide-filter-freq').value);
  const filterType = document.getElementById('btn-filter-type').textContent.toLowerCase();

  const delayMix = delayFeedback > 0 ? 0.35 : 0;
  const delayTime = activePreset !== 'custom' ? PRESETS[activePreset].delayTime : 0.25;

  const params = {
    pitch,
    distortion,
    bitcrush,
    delayTime,
    delayFeedback,
    delayMix,
    reverbRoomSize: 0.6, // Default room size
    reverbMix,
    filterType,
    filterFreq
  };

  tweakNodesFromParams(params);
}

// 7. UI Listeners Setup
function setupUIEventListeners() {
  // --- Category Tabs Switcher ---
  const tabs = document.querySelectorAll('.tab-btn');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      // Deactivate all
      tabs.forEach(t => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      document.querySelectorAll('.voice-grid').forEach(g => g.classList.remove('active'));

      // Activate active
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');
      const gridId = `grid-${tab.dataset.tab}`;
      document.getElementById(gridId).classList.add('active');
    });
  });

  // --- Voice Preset Selection Cards ---
  const voiceCards = document.querySelectorAll('.voice-card');
  voiceCards.forEach(card => {
    card.addEventListener('click', async () => {
      await startAudioContext();
      
      voiceCards.forEach(c => c.classList.remove('active'));
      card.classList.add('active');

      const presetKey = card.dataset.voice;
      activePreset = presetKey;

      // Morph background theme color
      document.body.setAttribute('data-theme', PRESETS[presetKey].bodyTheme);

      // Disable/Enable Sliders based on preset selection
      const slidersPanel = document.querySelector('.sliders-container');
      if (presetKey === 'custom') {
        slidersPanel.classList.remove('disabled');
        readSlidersAndTweakNodes();
      } else {
        slidersPanel.classList.add('disabled');
        tweakNodesFromParams(PRESETS[presetKey]);
        updateSlidersUI(PRESETS[presetKey]);
      }

      updateStatus(`Morphing profile: ${card.querySelector('.voice-name').textContent}`);
    });
  });

  // --- Manual Sliders Interaction ---
  const sliders = document.querySelectorAll('.slider-input');
  sliders.forEach(slider => {
    slider.addEventListener('input', () => {
      // If sliders are updated manually, automatically switch preset to Custom Alchemist
      if (activePreset !== 'custom') {
        switchToCustomPreset();
      }
      
      // Update label displays
      updateSingleSliderUI(slider.id);
      readSlidersAndTweakNodes();
    });
  });

  // Filter Type Toggle Button
  const btnFilterType = document.getElementById('btn-filter-type');
  btnFilterType.addEventListener('click', () => {
    if (activePreset !== 'custom') {
      switchToCustomPreset();
    }
    const isLP = btnFilterType.textContent === 'Lowpass';
    btnFilterType.textContent = isLP ? 'Highpass' : 'Lowpass';
    
    // Trigger slider label update
    updateSingleSliderUI('slide-filter-freq');
    readSlidersAndTweakNodes();
  });

  // --- Audio Inputs: Microphone ---
  const btnMic = document.getElementById('btn-mic-toggle');
  btnMic.addEventListener('click', async () => {
    await startAudioContext();

    if (!isMicActive) {
      // Activate Microphone
      try {
        if (!micSource) {
          micSource = new Tone.UserMedia();
        }
        await micSource.open();
        micSource.connect(inputGain);
        
        isMicActive = true;
        btnMic.classList.add('btn-primary');
        btnMic.classList.remove('btn-secondary');
        document.getElementById('txt-mic-status').textContent = 'Mute Mic';
        document.getElementById('mic-active-glow').classList.add('active');
        
        // Hide idle text in visualizer
        document.getElementById('visualizer-idle-txt').classList.add('hidden');
        updateStatus('Microphone active. Mutating voice...');
      } catch (err) {
        console.error('Microphone access denied:', err);
        alert('Could not access microphone. Ensure you have granted permission in browser settings.');
        updateStatus('Microphone access failed.');
      }
    } else {
      // Deactivate Microphone
      if (micSource) {
        micSource.disconnect();
        micSource.close();
      }
      isMicActive = false;
      btnMic.classList.remove('btn-primary');
      document.getElementById('txt-mic-status').textContent = 'Activate Mic';
      document.getElementById('mic-active-glow').classList.remove('active');
      
      if (!filePlayer || filePlayer.state !== 'started') {
        document.getElementById('visualizer-idle-txt').classList.remove('hidden');
      }
      updateStatus('Microphone muted.');
    }
  });

  // Hear-yourself / Monitor checkbox listener
  const chkMonitor = document.getElementById('chk-monitor');
  chkMonitor.addEventListener('change', () => {
    if (monitorGain) {
      monitorGain.gain.value = chkMonitor.checked ? 1.0 : 0.0;
    }
  });

  // --- Audio Inputs: File Upload ---
  const dropzone = document.getElementById('dropzone');
  const fileInput = document.getElementById('file-input');

  dropzone.addEventListener('click', () => fileInput.click());
  
  dropzone.addEventListener('dragover', (e) => {
    e.preventDefault();
    dropzone.classList.add('dragover');
  });

  dropzone.addEventListener('dragleave', () => {
    dropzone.classList.remove('dragover');
  });

  dropzone.addEventListener('drop', (e) => {
    e.preventDefault();
    dropzone.classList.remove('dragover');
    if (e.dataTransfer.files.length > 0) {
      loadAudioFile(e.dataTransfer.files[0]);
    }
  });

  fileInput.addEventListener('change', (e) => {
    if (e.target.files.length > 0) {
      loadAudioFile(e.target.files[0]);
    }
  });

  // File Player controls
  const btnPlayFile = document.getElementById('btn-play-file');
  const btnStopFile = document.getElementById('btn-stop-file');

  btnPlayFile.addEventListener('click', async () => {
    await startAudioContext();
    if (filePlayer && filePlayer.buffer.loaded) {
      // Restart playback
      filePlayer.stop();
      filePlayer.start();
      
      document.getElementById('visualizer-idle-txt').classList.add('hidden');
      startFileProgressTimer();
      updateStatus('Playing loaded file through modulator...');
    }
  });

  btnStopFile.addEventListener('click', () => {
    if (filePlayer) {
      filePlayer.stop();
      clearInterval(progressInterval);
      document.getElementById('player-progress').style.width = '0%';
      
      if (!isMicActive) {
        document.getElementById('visualizer-idle-txt').classList.remove('hidden');
      }
      updateStatus('File playback stopped.');
    }
  });

  // --- Recorder Controls ---
  const btnRecord = document.getElementById('btn-record');
  btnRecord.addEventListener('click', async () => {
    await startAudioContext();
    toggleRecording();
  });
}

// 8. Preset Helper Functions
function switchToCustomPreset() {
  activePreset = 'custom';
  document.body.setAttribute('data-theme', 'custom');
  
  // Update cards UI
  document.querySelectorAll('.voice-card').forEach(c => c.classList.remove('active'));
  document.getElementById('vc-custom-card').classList.add('active');

  // Trigger Custom Tab activation
  document.querySelectorAll('.tab-btn').forEach(t => t.classList.remove('active'));
  document.getElementById('tab-custom').classList.add('active');
  document.querySelectorAll('.voice-grid').forEach(g => g.classList.remove('active'));
  document.getElementById('grid-custom').classList.add('active');
  
  document.querySelector('.sliders-container').classList.remove('disabled');
}

// Sets the slider visual state to match preset numbers
function updateSlidersUI(params) {
  document.getElementById('slide-pitch').value = params.pitch;
  document.getElementById('slide-distortion').value = params.distortion;
  document.getElementById('slide-bitcrush').value = params.bitcrush;
  document.getElementById('slide-delay-feedback').value = params.delayFeedback;
  document.getElementById('slide-reverb-mix').value = params.reverbMix;
  document.getElementById('slide-filter-freq').value = params.filterFreq;
  document.getElementById('btn-filter-type').textContent = params.filterType === 'lowpass' ? 'Lowpass' : 'Highpass';

  // Redraw all displays
  updateSingleSliderUI('slide-pitch');
  updateSingleSliderUI('slide-distortion');
  updateSingleSliderUI('slide-bitcrush');
  updateSingleSliderUI('slide-delay-feedback');
  updateSingleSliderUI('slide-reverb-mix');
  updateSingleSliderUI('slide-filter-freq');
}

function updateSingleSliderUI(sliderId) {
  const value = document.getElementById(sliderId).value;
  switch (sliderId) {
    case 'slide-pitch':
      document.getElementById('val-pitch').textContent = value > 0 ? `+${value}` : value;
      break;
    case 'slide-distortion':
      document.getElementById('val-distortion').textContent = `${Math.round(value * 100)}%`;
      break;
    case 'slide-bitcrush':
      document.getElementById('val-bitcrush').textContent = value == 0 ? 'Off' : `${value} bits`;
      break;
    case 'slide-delay-feedback':
      document.getElementById('val-delay').textContent = value == 0 ? 'Off' : `${Math.round(value * 100)}% FB`;
      break;
    case 'slide-reverb-mix':
      document.getElementById('val-reverb').textContent = value == 0 ? 'Off' : `${Math.round(value * 100)}%`;
      break;
    case 'slide-filter-freq':
      const type = document.getElementById('btn-filter-type').textContent;
      const typeAbbrev = type === 'Lowpass' ? 'LP' : 'HP';
      document.getElementById('val-filter').textContent = value >= 11500 ? 'Bypassed' : `${value}Hz (${typeAbbrev})`;
      break;
  }
}

// 9. File Loading Handler
function loadAudioFile(file) {
  // Validate file is indeed audio
  if (!file.type.startsWith('audio/')) {
    alert('Please upload a valid audio file.');
    return;
  }

  // Set up player
  initAudio();
  if (!filePlayer) {
    filePlayer = new Tone.Player().connect(inputGain);
  }

  const fileUrl = URL.createObjectURL(file);
  updateStatus(`Loading audio: ${file.name}...`);
  
  filePlayer.load(fileUrl).then(() => {
    // Show controls, set file descriptions
    document.getElementById('loaded-file-name').textContent = file.name;
    document.getElementById('loaded-file-duration').textContent = `0:00 / ${formatTime(filePlayer.buffer.duration)}`;
    document.getElementById('file-player-controls').classList.remove('hidden');
    updateStatus(`Loaded file: ${file.name}. Ready to play.`);
  }).catch(err => {
    console.error('Failed to load audio file:', err);
    alert('Error loading file. Check if your browser supports this audio format.');
    updateStatus('Error loading audio file.');
  });
}

function startFileProgressTimer() {
  const progressBar = document.getElementById('player-progress');
  const duration = filePlayer.buffer.duration;
  const startTime = Tone.now();
  
  clearInterval(progressInterval);
  progressInterval = setInterval(() => {
    if (!filePlayer || filePlayer.state !== 'started') {
      clearInterval(progressInterval);
      progressBar.style.width = '0%';
      return;
    }
    const elapsed = Tone.now() - startTime;
    const pct = Math.min(100, (elapsed / duration) * 100);
    progressBar.style.width = `${pct}%`;
    document.getElementById('loaded-file-duration').textContent = `${formatTime(elapsed)} / ${formatTime(duration)}`;
  }, 100);
}

// 10. Recording Functionality
async function toggleRecording() {
  const btnRec = document.getElementById('btn-record');
  const txtRec = document.getElementById('txt-record-btn');
  const dotRec = document.getElementById('status-dot');

  if (!isRecording) {
    // Start Recording
    try {
      updateStatus('Initializing recorder...');
      
      // Clear previous outputs
      document.getElementById('audio-playback').classList.add('hidden');
      document.getElementById('btn-download').classList.add('hidden');
      
      recorderNode.start();
      isRecording = true;
      
      btnRec.classList.add('recording');
      txtRec.textContent = 'Stop Recording';
      dotRec.className = 'status-dot recording';
      
      // Start stopwatch timer
      recordingSeconds = 0;
      document.getElementById('txt-timer').textContent = '00:00';
      updateStatus('🔴 Recording mutated audio stream...');
      
      recordingInterval = setInterval(() => {
        recordingSeconds++;
        document.getElementById('txt-timer').textContent = formatTime(recordingSeconds);
      }, 1000);
    } catch (err) {
      console.error('Recording initialization failed:', err);
      updateStatus('Recording failed.');
    }
  } else {
    // Stop Recording
    clearInterval(recordingInterval);
    updateStatus('Saving recording...');
    
    const recordingBlob = await recorderNode.stop();
    isRecording = false;
    
    btnRec.classList.remove('recording');
    txtRec.textContent = 'Record Mutated Voice';
    dotRec.className = 'status-dot active';
    
    const audioUrl = URL.createObjectURL(recordingBlob);
    
    // Update Playback audio element
    const player = document.getElementById('audio-playback');
    player.src = audioUrl;
    player.classList.remove('hidden');

    // Configure download buttons
    const btnDownload = document.getElementById('btn-download');
    btnDownload.classList.remove('hidden');
    btnDownload.removeAttribute('disabled');
    btnDownload.onclick = () => {
      const a = document.createElement('a');
      a.href = audioUrl;
      const formattedDate = new Date().toISOString().slice(0,10);
      a.download = `grimvoice_${activePreset}_${formattedDate}.webm`;
      a.click();
    };
    
    updateStatus('Recording saved. Play back or download below.');
  }
}

// 11. Visualizer Drawing Loop
function initVisualizer() {
  const canvas = document.getElementById('canvas-visualizer');
  const canvasCtx = canvas.getContext('2d');
  
  function resizeCanvas() {
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * window.devicePixelRatio;
    canvas.height = rect.height * window.devicePixelRatio;
  }
  
  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();

  function draw() {
    requestAnimationFrame(draw);

    const width = canvas.width;
    const height = canvas.height;

    // Faint overlay to create dynamic decay tails (oscilloscope motion blur)
    canvasCtx.fillStyle = 'rgba(6, 6, 8, 0.2)';
    canvasCtx.fillRect(0, 0, width, height);

    // If audio isn't initialized or mic/file aren't playing, draw a flat baseline
    const isPlaying = (isMicActive && micSource) || (filePlayer && filePlayer.state === 'started');
    if (!analyserNode || !isPlaying) {
      canvasCtx.lineWidth = 2;
      canvasCtx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
      canvasCtx.beginPath();
      canvasCtx.moveTo(0, height / 2);
      canvasCtx.lineTo(width, height / 2);
      canvasCtx.stroke();
      return;
    }

    const values = analyserNode.getValue();

    // Fetch dynamic CSS color for stroke
    const themeColor = getComputedStyle(document.body).getPropertyValue('--theme-color').trim() || '#ffaa00';
    canvasCtx.lineWidth = 3;
    canvasCtx.strokeStyle = themeColor;
    
    // Draw neon glowing shadow lines
    canvasCtx.shadowBlur = 8;
    canvasCtx.shadowColor = themeColor;

    canvasCtx.beginPath();

    const sliceWidth = width / values.length;
    let x = 0;

    for (let i = 0; i < values.length; i++) {
      const v = values[i];
      // Map float values [-1, 1] to canvas Y-axis
      const y = ((v + 1) / 2) * height;

      if (i === 0) {
        canvasCtx.moveTo(x, y);
      } else {
        canvasCtx.lineTo(x, y);
      }

      x += sliceWidth;
    }

    canvasCtx.lineTo(width, height / 2);
    canvasCtx.stroke();
    
    // Reset shadow properties for general canvas performance
    canvasCtx.shadowBlur = 0;
  }

  draw();
}

// --- Utility Helpers ---
function formatTime(seconds) {
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
}

function updateStatus(message) {
  document.getElementById('txt-status-text').textContent = message;
  const dot = document.getElementById('status-dot');
  if (isRecording) {
    dot.className = 'status-dot recording';
  } else if (isMicActive || (filePlayer && filePlayer.state === 'started')) {
    dot.className = 'status-dot active';
  } else {
    dot.className = 'status-dot';
  }
}
