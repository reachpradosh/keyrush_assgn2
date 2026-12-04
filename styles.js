//defining a reusable function toggleTheme(); document.body helps find <body>, classList checks the classes in CSS
    function toggleTheme() {
      document.body.classList.toggle("dark-mode");
    }
    let selectedTime=30;
    let timeLeft=30;
    let timerInterval=null;//basically no countdown has started yet
    let elapsedTime = 0;
    function toggleTimerMenu(){
        let menu=document.getElementById("timerMenu");
        if(menu.style.display=="block")//checking if menu is being displayed
        {
            menu.style.display="none";
        }
        else menu.style.display="block";
    }
    function selectTime(seconds){
        selectedTime=seconds;
        timeLeft=selectedTime;
        document.getElementById("timerMenu").style.display="none";//closes option menu after person chooses
        resetTimer();//updates and resets timer to run 1sec for next display
    }
    function updateTimerDisplay(){
        let minutes=Math.floor(timeLeft/60);
        let seconds=timeLeft%60;
        document.getElementById("timerDisplay").textContent=//textContent is used to make text appear
            String(minutes).padStart(2, "0")+":"+//makes sure that number appearing is two digits and if one digit only, left side digit is 0
            String(seconds).padStart(2,"0");
    }
    function resetTimer(){
        clearInterval(timerInterval);//stops countdown currently running
        timerInterval=null;
        elapsedTime = 0;
        timeLeft=selectedTime;
        document.getElementById("typingInput").value = "";
        updateTimerDisplay();
        checkTyping();
    }
    function startTimer(){
        if(timerInterval!=null){
            return;//this is to ensure that only one countdown is running at a time. if a countdown is already running, then fn returns
        }
        timerInterval=setInterval(function(){//setInterval repeatedly executes a function in time we give
            if (timeLeft <= 0) {
                showResults();
                return;
            }
            document.getElementById("reset").style.display="block";
            timeLeft--;
            elapsedTime++;
            updateTimerDisplay();
        },1000);//here its 1000ms, whichs the time after which timerInterval updates with time left
    }
function selectLevel(wordBank) {
    generateSentences(wordBank); // existing word generator
        resetTimer();
    document.getElementById("levels").style.display = "none";
}
function toggleLevels(){
        if (elapsedTime > 0) {
        return;
        }
        let choosing=document.getElementById("levels");
        if(choosing.style.display=="block")//checking if menu is being displayed
        {
            choosing.style.display="none";
                    selectedTime=30;
        }
        else choosing.style.display="block";
    }
let easySentences = [
    "dog", "comes", "short", "note", "play", "by", "birds", "little", "comes", "cup",
    "steady", "comes", "hot", "runs", "home", "wind", "room", "the", "room", "with",
    "is", "my", "is", "birds", "birds", "shine", "clear", "room", "write", "fast",
    "skill", "to", "blue", "stars", "water", "bright", "soft", "with", "up", "book",
    "morning", "tea", "sing", "short", "dog", "quiet", "start", "cup", "read", "step",
    "runs", "clear", "drink", "write", "to", "week", "dog", "blue", "game", "shine",
    "open", "comes", "work", "read", "cup", "learn", "time", "work", "runs", "day",
    "quick", "helps", "read", "and", "sky", "read", "soft", "by", "day", "cup",
    "week", "steady", "birds", "up", "sing", "small", "door", "little", "to", "week",
    "fast", "skill", "bright"
];

let mediumSentences = [
    "market", "simple", "bridge", "garden", "window", "travel", "silver", "planet", "butter", "finger",
    "forest", "double", "pocket", "orange", "castle", "rabbit", "summer", "pencil", "rocket", "mirror",
    "shadow", "island", "hammer", "turtle", "blanket", "anchor", "beacon", "canyon", "desert", "engine",
    "fabric", "goblet", "harbor", "jacket", "ladder", "magnet", "napkin", "orchard", "pillow", "ribbon",
    "saddle", "temple", "valley", "winter", "yellow", "zipper", "basket", "carpet", "donkey", "feather",
    "gravel", "helmet", "insect", "jungle", "kettle", "lemon", "marble", "needle", "olive", "pepper",
    "quartz", "radish", "sailor", "ticket", "umbrella", "velvet", "whistle", "yogurt", "zebra", "bottle",
    "candle", "drawer", "elbow", "flower", "guitar", "honey", "icicle", "jigsaw", "kitten", "lantern",
    "muffin", "noodle", "oyster", "pirate", "quiver", "river", "statute", "thunder", "urchin", "village",
    "walnut", "yacht", "zero", "autumn", "branch", "circle", "dragon", "effort", "fossil", "gallop",
    "horizon", "igloo", "journey", "kingdom", "lizard", "meadow", "nectar", "ocean", "parcel", "quiet",
    "rescue", "signal", "tunnel", "utility", "voyage", "wizard", "yellow", "anchor", "bridge", "castle",
    "desert", "engine", "forest", "garden", "harbor", "island", "jacket", "kettle", "ladder", "market",
    "napkin", "orange", "pencil", "rabbit", "silver", "temple", "valley", "window", "winter", "zipper",
    "basket", "candle", "dragon", "feather", "gravel", "honey", "jungle", "lemon", "marble", "needle",
    "olive", "pirate", "river", "sailor", "thunder", "village", "walnut", "yogurt", "zebra", "planet"
];

let hardSentences = [
    "rhythm", "zephyr", "awkward", "psychology", "labyrinth", "oxygen", "quartz", "symptom", "pneumonia", "synchronize",
    "xylophone", "fluorescent", "equilibrium", "phenomenon", "vacuum", "silhouette", "bureaucracy", "camouflage", "juxtaposition", "acoustics",
    "asphyxiate", "bourgeoisie", "chrysanthemum", "connoisseur", "dichotomy", "effervescent", "exhilarate", "facsimile", "garrulous", "heterogeneous",
    "idiosyncrasy", "kaleidoscope", "lieutenant", "maintenance", "narcissistic", "onomatopoeia", "paradigm", "quintessential", "reconnaissance", "sacrilegious",
    "surveillance", "therapeutic", "ubiquitous", "vicissitude", "whimsical", "acquiesce", "benevolent", "circumlocution", "deleterious", "exacerbate",
    "fastidious", "grandiloquent", "hierarchy", "ignominious", "juxtapose", "lugubrious", "magnanimous", "nefarious", "obfuscate", "panacea",
    "recalcitrant", "sycophant", "taciturn", "unencumbered", "vacillate", "zealous", "aberration", "bellicose", "cacophony", "dearth",
    "ebullient", "facetious", "gregarious", "hapless", "iconoclast", "jocular", "kinetic", "laconic", "mendacious", "nascent",
    "obsequious", "pellucid", "quixotic", "rambunctious", "sagacious", "tremulous", "usurp", "vociferous", "winsome", "xenophobia",
    "yearning", "ziggurat", "alacrity", "bombastic", "caprice", "diffident", "enervate", "fractious", "guileless", "hegemony",
    "intransigent", "jaunty", "knavery", "loquacious", "munificent", "nonchalant", "ostentatious", "perfunctory", "querulous", "recondite",
    "sanguine", "truculent", "unctuous", "veracity", "wily", "yoke", "zephyr", "labyrinth", "psychology", "pneumonia",
    "fluorescent", "equilibrium", "phenomenon", "silhouette", "bureaucracy", "camouflage", "juxtaposition", "chrysanthemum", "connoisseur", "dichotomy",
    "effervescent", "facsimile", "heterogeneous", "idiosyncrasy", "kaleidoscope", "lieutenant", "maintenance", "paradigm", "quintessential", "reconnaissance",
    "surveillance", "therapeutic", "ubiquitous", "whimsical", "circumlocution", "exacerbate", "fastidious", "hierarchy", "magnanimous", "obfuscate",
    "recalcitrant", "sycophant", "vacillate", "cacophony", "gregarious", "iconoclast", "mendacious", "obsequious", "quixotic", "sagacious",
    "vociferous", "xenophobia", "ziggurat"
];

function generateSentences(wordBank){
    let generatedText = [];//array where you're going to temporarily collect 50 random words
    for (let i = 0; i < 50; i++) {
    let randomIndex=Math.floor(Math.random()*wordBank.length);
    let randomWord=wordBank[randomIndex];
    generatedText.push(randomWord);
    }
    let text=generatedText.join(" ");//stores all generated words
    let display=document.getElementById("typingText");//where words appear
    display.innerHTML="";//clears prev text everytime this fn is called; like clears one level's words before next level begins
    for(let i=0;i<text.length;i++){
        let char=document.createElement("span");
        char.textContent=text[i];//puts a character inside the span element
        char.style.color="#999999";
        display.appendChild(char);//adds character to display/adds character to typingText div; basically separates a word into characterd
    }
}
document.getElementById("typingInput").addEventListener("input", checkTyping);//tells java to look for an event, which's input here and then checkTyping fn shld run
function checkTyping(){
    let typedText=document.getElementById("typingInput").value;//typingInput is the textarea, .value gets the text currently inside it
    if (typedText.length > 0) {
    startTimer();
    }
    let characters = document.getElementById("typingText").children;//.children gives access to individual characters
    let c=0;
    for(let i = 0; i < characters.length; i++) {
        characters[i].classList.remove("current");
    if(i < typedText.length) {//lets say i deleted few letters, then 'i' would be lesser the typedText's length and else loop will run
        if(typedText[i] == characters[i].textContent) {
            c++;
            characters[i].style.color = "green";
        }
        else {
            characters[i].style.color = "red";
        }
    }
    else {
        characters[i].style.color = "#999999";
    }
}
if (typedText.length < characters.length) {
    characters[typedText.length].classList.add("current");
}
    let accuracy=0;
    if(typedText.length>0)
    {
        accuracy=(c/typedText.length)*100;
    }
    if (typedText.length > 0) {
    updateStats(c, typedText.length, typedText);
}
if (typedText.length > 0 &&
    typedText.length == characters.length &&
    c == characters.length) {

    showResults();
}
}
let nextChar = characters[typedText.length];

if (nextChar) {
    cursor.style.display = "inline-block";
    nextChar.before(cursor);
}
function updateStats(correct, total, typedText){
    let minutes = elapsedTime / 60;

    if (minutes == 0) {
        return;
    }

    let words = 0;

    for (let i = 0; i < typedText.length; i++) {
    if (typedText[i] == " ") {
        words++;
    }
    }

    let wpm = Math.round((words+1) / minutes);
    let cp = Math.round(correct / minutes);
    let accuracy = Math.round((correct / total) * 100);

    document.getElementById("wpm").textContent = wpm;
    document.getElementById("cp").textContent = cp;
    document.getElementById("accuracy").textContent = accuracy;
}
function chooseAnimal(wpm) {
    let animal = document.getElementById("animal");

    if (wpm <= 40) {
        animal.textContent = "🐢 TURTLE: THE STEADY TYPER!";
    }
    else if (wpm <= 90) {
        animal.textContent = "🐎 HORSE: THE PACE SETTER!";
    }
    else {
        animal.textContent = "🐆 CHEETAH: THE KEYBOARD PREDATOR!";
    }
}
function goBack(){
        resetTimer();
        document.getElementById("typingPage").style.display = "block";
        document.getElementById("resultsPage").style.display = "none";
}
function showResults() {
    clearInterval(timerInterval);
    timerInterval = null;

    chooseAnimal(Number(document.getElementById("wpm").textContent));

    document.getElementById("typingPage").style.display = "none";
    document.getElementById("resultsPage").style.display = "block";
}
