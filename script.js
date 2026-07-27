const symbols = [
    {name: "images/assassino.webp", weight: 25, multiplier: 2},
    {name: "images/troppi.webp", weight: 25, multiplier: 3},
    {name: "images/patapim.webp", weight: 20, multiplier: 5},
    {name: "images/crocodilo.png", weight: 15, multiplier: 10},
    {name: "images/tralala.png", weight: 10, multiplier: 25},
    {name: "images/sahur.webp", weight: 5, multiplier: 200},
];

let numberOfReels = 3;
const reelCountSelector = document.querySelector("#reelCount");
reelCountSelector.addEventListener("change", rebuildReels);

const reelContainer = document.querySelector("#reelContainer");
let reelElements = [];  // holds the struct symbols in each reel slot

let balance = 100;
const balanceText = document.querySelector("#balance");
balanceText.textContent = `Balance: ${balance}`;

const betInput = document.getElementById('betAmount');
let betAmount = parseInt(betInput.value);

let spinCount = 0;
const spinCountText = document.querySelector("#spinCount");

const spinButton = document.querySelector("button");
spinButton.addEventListener("click", generateResult);

const resultText = document.querySelector("#result");

function createReels() {
    for (let i = 0; i < numberOfReels; i++) {
        const reelDiv = document.createElement("div");
        reelDiv.id = `reel${i+1}`;

        const img = document.createElement("img");
        img.src = "images/Sahur.webp";
        img.width = 200;

        reelDiv.appendChild(img);
        reelContainer.appendChild(reelDiv);
        reelElements.push({img: img, symbol: symbols[5]}); 
        // no need to push the img cuz we don't need the whole div when updating image
    }
}

// clear everything in reelElements before creating again
function rebuildReels() {
    reelContainer.innerHTML = ""; // clear existing reel divs
    reelElements = [];

    // set numberOfReels
    numberOfReels = parseInt(reelCountSelector.value);

    createReels();
}

createReels();

function generateResult() {
    // getting betAmount
    if (betInput.value === "" || parseInt(betInput.value) <= 0) {
        betInput.value = 5;
    }
    
    if (balance - betInput.value < 0)
    {
        resultText.textContent = "BALANCE TOO LOW FOR THIS BET AMOUNT"
        return;
    }

    betAmount = betInput.value;

    // deduct from balance
    balance -= betAmount;
    balanceText.textContent = `Balance: ${balance}`;
    spinCount++;
    spinCountText.textContent = `Spins: ${spinCount}`;

    let reels = [];

    // generate a random number within 1 to 100
    for (let i = 0; i < numberOfReels; i++) {
        reels.push(Math.floor((Math.random() * 100) + 1)); // 1 to 100
    }

    // convert numbers into symbols, it now stores an entry in symbols
    for (let i = 0; i < numberOfReels; i++) {
        reels[i] = assignSymbol(reels[i], symbols);
    }

    // update the reelElements
    for (let i = 0; i < numberOfReels; i++) {
        reelElements[i].img.src = reels[i].name;
        reelElements[i].symbol = reels[i];
    }

    //TODO: replace with scrolling animation
    //checkRowWin(reelElements);

    playSpinAnimation(reels);
}

function playSpinAnimation(finalReels) {
    resultText.textContent = `...`;
    spinButton.disabled = true; // disable until animation ends

    for (let i = 0; i < numberOfReels; i++) {
        const intervalID = setInterval(
            () => {
                let randomIndex = Math.floor(Math.random() * symbols.length);
                const randomSymbol = symbols[randomIndex];
                reelElements[i].img.src = randomSymbol.name;
            }, 50);
        
        const stopDelay = 800 + (i * 400); // stagger stop timing
        
        setTimeout(
            () => {
                clearInterval(intervalID);
                reelElements[i].img.src = finalReels[i].name;
                reelElements[i].symbol = finalReels[i];

                // check wins when
                if (i === numberOfReels-1) {
                    checkRowWin();
                    spinButton.disabled = false;
                }
            }, stopDelay);
    }
}

function checkRowWin() {
    // create the 2D array
    const sequences = [];

    resultText.textContent = "...";

    // two pass approach, this pass identifies sequences and their lengths
    let i = 0;
    while (i < numberOfReels) {
        let sequenceLength = 0;
        let sequenceSymbol = reelElements[i];

        // find sequence length
        let j = i;
        while (j < numberOfReels && reelElements[j].symbol.name == sequenceSymbol.symbol.name) {
            sequenceLength++;
            j++
        }

        if (sequenceLength > 1) {
            sequences.push({symbol: sequenceSymbol.symbol, count: sequenceLength});
        }

        // update to new spot so we dont recount the sequence
        i = j;
    }

    let totalMultiplier = 0;
    let resultMessage = "";
    // second pass, calculate totalMultiplier
    for (let i = 0; i < sequences.length; i++) {
        // multiplier divided by sequence length (higher multiplier with longer)
        const multiplier = (sequences[i].symbol.multiplier / (numberOfReels / sequences[i].count));
        const roundedMultiplier = Math.round(multiplier * 100) / 100;
        totalMultiplier += roundedMultiplier;
    }

    // calculate payout (betAmount + totalMultiplier), rounding in between
    totalMultiplier = Math.round(totalMultiplier * 100) / 100
    let payout = betAmount * totalMultiplier;
    payout = Math.round(payout * 100) / 100;
    balance += payout;
    balance = Math.round(balance * 100) / 100;


    // display all the mutipliers applied, and display new balance
    balanceText.textContent = `Balance: ${balance}`;
    if (totalMultiplier > 0) {
        resultText.textContent = `x${totalMultiplier} MULTIPLER!! EARNED $${payout}`;
    }
    else {
        resultText.textContent = `...`;
    }
}

// convert these numbers into symbols given the weights
function assignSymbol(value, symbols) {
    let sum = 0;
    for (let i = 0; i < symbols.length; i++) {
        sum += symbols[i].weight;

        if (value <= sum) {
            return symbols[i];
        }
    }

    return symbols[symbols.length - 1]; // fallback case
}