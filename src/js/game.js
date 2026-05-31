import Warrior from './modules/Warrior';
import Archer from './modules/Archer';
import Mage from './modules/Mage';
import Dwarf from './modules/Dwarf';
import Crossbowman from './modules/Crossbowman';
import Demiurge from './modules/Demiurge';

function renderPlayers(players) {
  const game = document.getElementById('game');

  game.innerHTML = '';

  players.forEach((player) => {
    const card = document.createElement('div');

    card.className = 'player-card';

    card.innerHTML = `
      <h2 class="player-name">${player.name}</h2>

      <div class="player-stats">
        <div class="stat">
          <span class="stat-label">Life</span>
          <span class="stat-value">${player.life.toFixed(1)}</span>
        </div>

        <div class="stat">
          <span class="stat-label">Magic</span>
          <span class="stat-value">${player.magic.toFixed(1)}</span>
        </div>

        <div class="stat">
          <span class="stat-label">Weapon</span>
          <span class="stat-value">${player.weapon.name}</span>
        </div>

        <div class="stat">
          <span class="stat-label">Position</span>
          <span class="stat-value">${player.position}</span>
        </div>
      </div>
    `;

    game.appendChild(card);
  });
}

export default function play() {
  let alivePlayers = [
    new Warrior(0, 'Воин'),
    new Archer(5, 'Лучник'),
    new Mage(10, 'Маг'),
    new Dwarf(15, 'Гном'),
    new Crossbowman(20, 'Арбалетчик'),
    new Demiurge(25, 'Демиург'),
  ];

  renderPlayers(alivePlayers);

  const interval = setInterval(() => {
    alivePlayers.forEach((player) => {
      player.turn(alivePlayers);
    });

    alivePlayers = alivePlayers.filter((player) => !player.isDead());

    renderPlayers(alivePlayers);

    if (alivePlayers.length === 1) {
      clearInterval(interval);

      const winner = document.createElement('h1');

      winner.className = 'winner';
      winner.textContent = `Winner: ${alivePlayers[0].name}`;

      document.getElementById('game').appendChild(winner);
    }
  }, 1000);
}
