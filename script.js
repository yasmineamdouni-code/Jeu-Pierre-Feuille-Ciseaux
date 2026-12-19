const icons = { rock: '✊', paper: '✋', scissors: '✌️' };
const names = { rock: 'Pierre', paper: 'Feuille', scissors: 'Ciseaux' };
let playerScore = 0, computerScore = 0, rounds = 0, finished = false;
const playerScoreEl = document.getElementById('player-score');
const computerScoreEl = document.getElementById('computer-score');
const historyList = document.getElementById('history-list');
function play(playerChoice) {
  if (finished) return;
  const options = Object.keys(icons);
  const computerChoice = options[Math.floor(Math.random() * options.length)];
  let outcome = 'draw', message = 'Égalité !';
  if (playerChoice !== computerChoice) {
    const playerWins = (playerChoice === 'rock' && computerChoice === 'scissors') ||
      (playerChoice === 'paper' && computerChoice === 'rock') ||
      (playerChoice === 'scissors' && computerChoice === 'paper');
    outcome = playerWins ? 'win' : 'loss';
    message = playerWins ? 'Bravo, vous gagnez !' : 'Cette manche est pour l’ordinateur.';
    if (playerWins) playerScore++; else computerScore++;
  }
  rounds++;
  playerScoreEl.textContent = playerScore;
  computerScoreEl.textContent = computerScore;
  document.getElementById('player-pick').textContent = icons[playerChoice];
  document.getElementById('computer-pick').textContent = icons[computerChoice];
  document.getElementById('round-result').textContent = message;
  document.getElementById('round-detail').textContent = `${names[playerChoice]} contre ${names[computerChoice]}`;
  addHistory(playerChoice, computerChoice, outcome);
  document.getElementById('round-count').textContent = `${rounds} manche${rounds > 1 ? 's' : ''}`;
  if (playerScore === 5 || computerScore === 5) {
    finished = true;
    const winner = playerScore === 5 ? 'Vous avez gagné la partie ! 🎉' : 'L’ordinateur remporte la partie.';
    document.getElementById('match-status').textContent = `${winner} Cliquez sur Réinitialiser pour rejouer.`;
  } else {
    document.getElementById('match-status').textContent = `Première équipe à 5 points · Encore ${5 - Math.max(playerScore, computerScore)} point(s) pour gagner.`;
  }
}
function addHistory(player, computer, outcome) {
  const empty = historyList.querySelector('.empty-history');
  if (empty) empty.remove();
  const item = document.createElement('li');
  item.className = outcome;
  const description = document.createElement('span');
  description.textContent = `Manche ${rounds} · Vous : ${names[player]} ${icons[player]} / Ordi : ${names[computer]} ${icons[computer]}`;
  const result = document.createElement('strong');
  result.textContent = outcome === 'win' ? 'Gagné' : outcome === 'loss' ? 'Perdu' : 'Égalité';
  item.append(description, result);
  historyList.prepend(item);
}
document.querySelectorAll('.choice').forEach(button => button.addEventListener('click', () => play(button.dataset.choice)));
document.getElementById('reset').addEventListener('click', () => {
  playerScore = 0; computerScore = 0; rounds = 0; finished = false;
  playerScoreEl.textContent = '0'; computerScoreEl.textContent = '0';
  document.getElementById('player-pick').textContent = '?';
  document.getElementById('computer-pick').textContent = '?';
  document.getElementById('round-result').textContent = 'Prêt·e ?';
  document.getElementById('round-detail').textContent = 'Choisissez une main pour commencer.';
  document.getElementById('match-status').textContent = 'Première équipe à 5 points remporte la partie.';
  document.getElementById('round-count').textContent = '0 manche';
  historyList.innerHTML = '<li class="empty-history">Vos résultats apparaîtront ici.</li>';
});