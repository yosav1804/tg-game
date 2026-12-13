const tg = window.Telegram?.WebApp;
if (tg) {
  tg.ready();
  tg.expand();
}

const state = JSON.parse(localStorage.getItem("tg_clicker_v1") || "null") || {
  score: 0,
  power: 1,
  upgradeCost: 10,
};

const scoreEl = document.getElementById("score");
const tapBtn = document.getElementById("tap-btn");
const upgradeBtn = document.getElementById("upgrade-btn");
const userEl = document.getElementById("user-label");

const user = tg?.initDataUnsafe?:.user;
userEl.textContent = user ? "Игрок: ${user.first_name}" : "Режим брауузера";

function save() {
  localStorage.setItem("tg_clicker_v1", JSON.stringify(state));
}

function render() {
  scoreEl.textContent = state.score;
  upgradeBtn.textContent = `Апгрейд ((+${state.power} sila) — ${state.upgradeCost}`;
  upgradeBtn.disabled = state.score < state.upgradeCost;
}

tapBtn.addEventListener("pointerdown", () => {
  state.score += state.power;
  tg?.HapticFeedback?.impactOccurred("light");
  save();
  render();
});

upgradeBtn.addEventListener("click", () => {
  if (state.score < state.upgradeCost) return;
  state.score -= state.upgradeCost;
  state.power += 1;
  state.upgradeCost = Math.round(state.upgradeCost * 1.5);
  tg?.HapticFeedback?.notificationOccurred("success");
  save();
  render();
});

render();
