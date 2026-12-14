// 1. Setup Audio Context and target the YouTube Video
const video = document.querySelector('video');
const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
const source = audioCtx.createMediaElementSource(video);

// 2. Create Equalizer Bands (Filters)
const bass = audioCtx.createBiquadFilter();
bass.type = 'lowshelf';
bass.frequency.value = 250; // Bass range

const mid = audioCtx.createBiquadFilter();
mid.type = 'peaking';
mid.frequency.value = 1000; // Mid range
mid.Q.value = 1;

const treble = audioCtx.createBiquadFilter();
treble.type = 'highshelf';
treble.frequency.value = 4000; // Treble range

// 3. Connect the Audio Chain: Source -> Bass -> Mid -> Treble -> Speakers
source.connect(bass);
bass.connect(mid);
mid.connect(treble);
treble.connect(audioCtx.destination);

// 4. Helper function to adjust levels (Gain in dB)
window.setEQ = (b, m, t) => {
    bass.gain.value = b;
    mid.gain.value = m;
    treble.gain.value = t;
    console.log(`EQ Updated -> Bass: ${b}dB, Mid: ${m}dB, Treble: ${t}dB`);
};

console.log("Equalizer Ready! Use setEQ(bass, mid, treble) to adjust. Example: setEQ(10, 0, -5)");
