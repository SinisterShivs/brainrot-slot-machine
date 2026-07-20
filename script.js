const symbols = [
    {name: "images/assassino.webp", weight: 25, multiplier: 2},
    {name: "images/troppi.webp", weight: 25, multiplier: 3},
    {name: "images/patapim.webp", weight: 20, multiplier: 5},
    {name: "images/crocodilo.png", weight: 15, multiplier: 10},
    {name: "images/tralala.png", weight: 10, multiplier: 25},
    {name: "images/sahur.webp", weight: 5, multiplier: 100},
];

const numberOfReels = 3; // only works with 3 for now
const reelContainer = document.querySelector("#reelContainer");
const reelElements = [];  // holds the struct symbols in each reel slot

let balance = 100;
const balanceText = document.querySelector("#balance");
balanceText.textContent = `Balance: ${balance}`;

let spinCost = 5;
const spinCostIncrease = 5;
let spinCount = 0;
const spinCostText = document.querySelector("#spinCost");
const spinCountText = document.querySelector("#spinCount");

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

createReels();

const button = document.querySelector("button");
button.addEventListener("click", generateResult);

function generateResult() {
    if ((balance - spinCost) < 0)
    {
        resultText.textContent = `u broke asl, pack it up and refresh the page yo`;
        return;
    }

    // deduct from balance
    balance -= spinCost;
    balanceText.textContent = `Balance: ${balance}`;
    spinCount++;
    spinCountText.textContent = `Spins: ${spinCount}`;

    // calculate spin cost based on spinCount
    if (spinCount % 10 === 0)
    {
        spinCost += spinCostIncrease;
    }
    spinCostText.textContent = `Spin Cost: ${spinCost}`;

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

    // full row
    let firstEntry = reelElements[0].symbol.name;
    let count = 1;
    for (let i = 1; i < numberOfReels; i++) {
        if (reelElements[i].symbol.name == firstEntry) {
            count++;
        }
    }
    if (count == numberOfReels) {
        resultText.textContent = `FULL ROW! x${reelElements[0].symbol.multiplier}`;
        balance += spinCost * reelElements[0].symbol.multiplier;
        balanceText.textContent = `Balance: ${balance}`;
        return;
    }

    //TODO: 3 in a row (for 4+ reels)

    // two in a row
    for (let i = 0; i < numberOfReels - 1; i++) {
        if (reelElements[i].symbol.name == reelElements[i+1].symbol.name) {
            resultText.textContent = `DOUBLE! x${(reelElements[i].symbol.multiplier) / 2}`;
            balance += spinCost * (reelElements[i].symbol.multiplier) / 2;
            balanceText.textContent = `Balance: ${balance}`;
            break;
        }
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