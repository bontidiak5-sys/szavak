let words = [
      {"hu": "alma", "en": "apple"},
      {"hu": "ház", "en": "house"},
      {"hu": "kutya", "en": "dog"},
      {"hu": "macska", "en": "cat"},
      {"hu": "iskola", "en": "school"},
      {"hu": "könyv", "en": "book"},
      {"hu": "szék", "en": "chair"},
      {"hu": "asztal", "en": "table"},
      {"hu": "ablak", "en": "window"},
      {"hu": "autó", "en": "car"},
      {"hu": "bicikli", "en": "bicycle"},
      {"hu": "piros", "en": "red"},
      {"hu": "kék", "en": "blue"},
      {"hu": "zöld", "en": "green"},
      {"hu": "sárga", "en": "yellow"},
      {"hu": "fekete", "en": "black"},
      {"hu": "fehér", "en": "white"},
      {"hu": "barna", "en": "brown"},
      {"hu": "narancs", "en": "orange"},
      {"hu": "rózsaszín", "en": "pink"},
      {"hu": "fa", "en": "tree"},
      {"hu": "virág", "en": "flower"},
      {"hu": "víz", "en": "water"},
      {"hu": "kenyér", "en": "bread"},
      {"hu": "tej", "en": "milk"},
      {"hu": "hús", "en": "meat"},
      {"hu": "tojás", "en": "egg"},
      {"hu": "hal", "en": "fish"},
      {"hu": "narancs", "en": "orange"},
      {"hu": "banán", "en": "banana"},
      {"hu": "szőlő", "en": "grape"},
      {"hu": "citrom", "en": "lemon"},
      {"hu": "hétfő", "en": "Monday"},
      {"hu": "kedd", "en": "Tuesday"},
      {"hu": "szerda", "en": "Wednesday"},
      {"hu": "csütörtök", "en": "Thursday"},
      {"hu": "péntek", "en": "Friday"},
      {"hu": "szombat", "en": "Saturday"},
      {"hu": "vasárnap", "en": "Sunday"},
      {"hu": "egy", "en": "one"},
      {"hu": "kettő", "en": "two"},
      {"hu": "három", "en": "three"},
      {"hu": "négy", "en": "four"},
      {"hu": "öt", "en": "five"},
      {"hu": "hat", "en": "six"},
      {"hu": "hét", "en": "seven"},
      {"hu": "nyolc", "en": "eight"},
      {"hu": "kilenc", "en": "nine"},
      {"hu": "tíz", "en": "ten"},
      {"hu": "reggel", "en": "morning"},
      {"hu": "dél", "en": "noon"},
      {"hu": "délután", "en": "afternoon"},
      {"hu": "este", "en": "evening"},
      {"hu": "éjszaka", "en": "night"},
      {"hu": "játék", "en": "game"},
      {"hu": "labda", "en": "ball"},
      {"hu": "óra", "en": "clock"},
      {"hu": "zene", "en": "music"},
      {"hu": "film", "en": "movie"},
      {"hu": "ceruza", "en": "pencil"},
      {"hu": "toll", "en": "pen"},
      {"hu": "papír", "en": "paper"},
      {"hu": "füzet", "en": "notebook"},
      {"hu": "kalap", "en": "hat"},
      {"hu": "cipő", "en": "shoe"},
      {"hu": "kabát", "en": "coat"},
      {"hu": "póló", "en": "t-shirt"},
      {"hu": "nadrág", "en": "pants"},
      {"hu": "eső", "en": "rain"},
      {"hu": "hó", "en": "snow"},
      {"hu": "nap", "en": "sun"},
      {"hu": "felhő", "en": "cloud"},
      {"hu": "szél", "en": "wind"},
      {"hu": "föld", "en": "earth"},
      {"hu": "tenger", "en": "sea"},
      {"hu": "hóember", "en": "snowman"},
      {"hu": "állat", "en": "animal"},
      {"hu": "madár", "en": "bird"},
      {"hu": "ló", "en": "horse"},
      {"hu": "tehén", "en": "cow"},
      {"hu": "disznó", "en": "pig"},
      {"hu": "csirke", "en": "chicken"},
      {"hu": "elefánt", "en": "elephant"},
      {"hu": "hajó", "en": "boat"},
      {"hu": "repülő", "en": "plane"},
      {"hu": "vonat", "en": "train"},
      {"hu": "busz", "en": "bus"},
      {"hu": "park", "en": "park"},
      {"hu": "kert", "en": "garden"},
      {"hu": "erdő", "en": "forest"},
      {"hu": "hegy", "en": "mountain"},
      {"hu": "tó", "en": "lake"},
      {"hu": "barát", "en": "friend"},
      {"hu": "család", "en": "family"},
      {"hu": "testvér", "en": "sibling"},
      {"hu": "anya", "en": "mother"},
      {"hu": "apa", "en": "father"},
      {"hu": "gyerek", "en": "child"},
      {"hu": "felnőtt", "en": "adult"}
    ]

function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}

let selectedEn = null;
let selectedHu = null;
let matched = new Set();
let success = 0;
let fail = 0;
let pairs = [];

function startGame() {
    document.getElementById('gameArea').style.display = '';
    success = 0;
    fail = 0;
    matched.clear();
    document.getElementById('successCount').textContent = '0';
    document.getElementById('failCount').textContent = '0';

    
    pairs = words.slice();
    shuffle(pairs);
    pairs = pairs.slice(0, 10);

    
    const enWords = pairs.map(p => p.en);
    const huWords = pairs.map(p => p.hu);
    shuffle(enWords);
    shuffle(huWords);

    const enCol = document.getElementById('enCol');
    const huCol = document.getElementById('huCol');
    enCol.innerHTML = '';
    huCol.innerHTML = '';

    enWords.forEach(en => {
        const btn = document.createElement('button');
        btn.textContent = en;
        btn.className = 'word-btn';
        btn.style.display = 'block'; 
        btn.style.width = '100%';
        btn.onclick = () => selectEn(btn, en);
        enCol.appendChild(btn);
    });
    huWords.forEach(hu => {
        const btn = document.createElement('button');
        btn.textContent = hu;
        btn.className = 'word-btn';
        btn.style.display = 'block'; 
        btn.style.width = '100%';
        btn.onclick = () => selectHu(btn, hu);
        huCol.appendChild(btn);
    });
}

function selectEn(btn, en) {
    if (matched.has(en)) return;
    if (selectedEn) selectedEn.classList.remove('selected');
    selectedEn = btn;
    btn.classList.add('selected');
    checkMatch();
}

function selectHu(btn, hu) {
    if (matched.has(hu)) return;
    if (selectedHu) selectedHu.classList.remove('selected');
    selectedHu = btn;
    btn.classList.add('selected');
    checkMatch();
}
function checkMatch() {
    if (selectedEn && selectedHu) {
        const pair = pairs.find(p => p.en === selectedEn.textContent && p.hu === selectedHu.textContent);
        if (pair) {
            selectedEn.style.background = 'lightgreen';
            selectedHu.style.background = 'lightgreen';
            matched.add(selectedEn.textContent);
            matched.add(selectedHu.textContent);
            success++;
            document.getElementById('successCount').textContent = success;
        } else {
            selectedEn.style.background = 'salmon';
            selectedHu.style.background = 'salmon';
            fail++;
            document.getElementById('failCount').textContent = fail;
        }
        setTimeout(() => {
            if (!matched.has(selectedEn.textContent)) selectedEn.style.background = '';
            if (!matched.has(selectedHu.textContent)) selectedHu.style.background = '';
            selectedEn.classList.remove('selected');
            selectedHu.classList.remove('selected');
            selectedEn = null;
            selectedHu = null;
        }, 700);
    }
}
document.getElementById('startBtn').onclick = startGame;


const style = document.createElement('style');
style.textContent = `.word-btn { margin: 5px; padding: 8px 16px; font-size: 16px; cursor:pointer; }
.selected { outline: 2px solid #333; }`;
document.head.appendChild(style);


