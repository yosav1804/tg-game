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

const user = tg?.initDataUnsafe?.user;
userEl.textContent = user
  ? `\u0418\u0433\u0440\u043e\u043a: ${user.first_name || user.username || "\u0411\u0435\u0437 \u0438\u043c\u0435\u043d\u0438"}`
  : "\u0420\u0435\u0436\u0438\u043c \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0430";

function save() {
  localStorage.setItem("tg_clicker_v1", JSON.stringify(state));
}

function render() {
  scoreEl.textContent = state.score;
  upgradeBtn.textContent = `\u0410\u043f\u0433\u0440\u0435\u0439\u0434 (+${state.power} \u0441\u0438\u043b\u0430) \u2014 ${state.upgradeCost}`;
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
