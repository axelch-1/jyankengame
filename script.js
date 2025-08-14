const playerResultImg = document.getElementById('player-result-img');
const computerResultImg = document.getElementById('computer-result-img');
const resultTextElement = document.getElementById('result-text');
const resultImageElement = document.getElementById('result-image');

const winSound = document.getElementById('win-sound');
const loseSound = document.getElementById('lose-sound');
const drawSound = document.getElementById('draw-sound');

const choiceToImage = {
    'rock': 'guu.png',
    'paper': 'paa.png',
    'scissors': 'choki.png'
};

const resultToImage = {
    'あなたの勝ちです！': '勝ち（透過）.png',
    'あなたの負けです。': '負け（透過）.png',
    '引き分けです！': '引き分け（透過）.png'
};

function play(playerChoice) {
    // Reset animations
    playerResultImg.classList.remove('blinking-border');
    computerResultImg.classList.remove('blinking-border');

    const choices = ['rock', 'paper', 'scissors'];
    const computerChoice = choices[Math.floor(Math.random() * choices.length)];

    playerResultImg.src = choiceToImage[playerChoice];
    computerResultImg.src = choiceToImage[computerChoice];

    let resultText = '';

    if (playerChoice === computerChoice) {
        resultText = '引き分けです！';
        drawSound.play();
    } else if (
        (playerChoice === 'rock' && computerChoice === 'scissors') ||
        (playerChoice === 'paper' && computerChoice === 'rock') ||
        (playerChoice === 'scissors' && computerChoice === 'paper')
    ) {
        resultText = 'あなたの勝ちです！';
        winSound.play();
        playerResultImg.classList.add('blinking-border');
    } else {
        resultText = 'あなたの負けです。';
        loseSound.play();
        computerResultImg.classList.add('blinking-border');
    }

    resultTextElement.textContent = resultText;
    resultImageElement.src = resultToImage[resultText];

    setTimeout(resetGame, 5000);
}

function resetGame() {
    playerResultImg.src = 'はてな.png';
    computerResultImg.src = 'はてな.png';
    resultImageElement.src = '開始（透過）.png';
    resultTextElement.textContent = '';
    playerResultImg.classList.remove('blinking-border');
    computerResultImg.classList.remove('blinking-border');
}