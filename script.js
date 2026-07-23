const symbols = [
    {name: "images/assassino.webp", weight: 25, multiplier: 2},
    {name: "images/troppi.webp", weight: 25, multiplier: 3},
    {name: "images/patapim.webp", weight: 20, multiplier: 5},
    {name: "images/crocodilo.png", weight: 15, multiplier: 10},
    {name: "images/tralala.png", weight: 10, multiplier: 25},
    {name: "images/sahur.webp", weight: 5, multiplier: 100},
];

let numberOfReels = 3; // only works with 3 for now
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

    checkRowWin(reelElements);
}
//TODO: specify which symbol scored
//TODO: for 4+ rows, account for two occurence of doubles
function checkRowWin(reelElements) {
    resultText.textContent = "...";

    // for (let currentReelIndex = 0; currentReelIndex < numberOfReels; currentReelIndex++) {
    //     let currentEntry = reelElements[currentReelIndex].symbol.name;
    //     /* 
    //         for every sequence length (full row, 6, 5, 4, 3, 2)
    //         numberOfReels - currentReelIndex shows the max sequence 
    //     */
    //     for (let currentSequence = numberOfReels - currentReelIndex; currentSequence > 1; currentSequence--) {
    //         let count = 0;
    //         // check for the sequence
    //         for (let i = currentReelIndex; i < numberOfReels; i++) {
    //             if (reelElements[i].symbol.name == currentEntry) {
    //                 count++;
    //             }
    //         }

    //         if (count == currentSequence)
    //         {
    //             resultText.textContent = `${} IN A ROW! x${(reelElement[currentReelIndex].symbol.multiplier) / (numberOfReels - )}`
    //         }
    //     }
    }

    // // full row
    // let firstEntry = reelElements[0].symbol.name;
    // let count = 1;
    // for (let i = 1; i < numberOfReels; i++) {
    //     if (reelElements[i].symbol.name == firstEntry) {
    //         count++;
    //     }
    // }
    // if (count == numberOfReels) {
    //     resultText.textContent = `FULL ROW! x${reelElements[0].symbol.multiplier}`;
    //     balance += betAmount * reelElements[0].symbol.multiplier;
    //     balanceText.textContent = `Balance: ${balance}`;
    //     return;
    // }

    // //TODO: 3 in a row (for 4+ reels)

    // // two in a row
    // for (let i = 0; i < numberOfReels - 1; i++) {
    //     if (reelElements[i].symbol.name == reelElements[i+1].symbol.name) {
    //         resultText.textContent = `DOUBLE! x${(reelElements[i].symbol.multiplier) / 2}`;
    //         balance += betAmount * (reelElements[i].symbol.multiplier) / 2;
    //         balanceText.textContent = `Balance: ${balance}`;
    //         break;
    //     }
    // }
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