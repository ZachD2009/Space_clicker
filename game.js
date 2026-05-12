let scrap = 0;
let energy = 0;
let progress = 0;
let scrapRate = 1;

const logList = document.getElementById("logList");
const modal = document.getElementById("modal");

function save() {
  localStorage.setItem(
    "starCadetSave",
    JSON.stringify({ scrap, energy, progress, scrapRate })
  );
}

function load() {
  const data = JSON.parse(localStorage.getItem("starCadetSave"));
  if (data) ({ scrap, energy, progress, scrapRate } = data);
}

function update() {
  document.getElementById("scrap").textContent = scrap;
  document.getElementById("energy").textContent = energy;
  document.getElementById("progress").textContent = progress;
  save();
}

function log(msg) {
  const li = document.createElement("li");
  li.textContent = msg;
  logList.appendChild(li);
}

load();
update();
log("Cadet online. Ship critically damaged.");

// Idle energy generation
setInterval(() => {
  energy += 1;
  update();
}, 3000);

document.getElementById("collectBtn").onclick = () => {
  scrap += scrapRate;
  update();
};

document.getElementById("puzzleBtn").onclick = () => {
  modal.innerHTML = `
    <div class="modal-box">
      <h3>Repair Puzzle</h3>
      <p>5 + 7 × 2 = ?</p>
      <input id="ans" />
      <button onclick="solve()">Submit</button>
    </div>`;
  modal.classList.remove("hidden");
};

window.solve = () => {
  const a = document.getElementById("ans").value;
  if (a == 19) {
    progress += 10;
    log("Puzzle solved. Hull integrity improved.");
  } else {
    log("Puzzle failed. Systems unstable.");
  }
  modal.classList.add("hidden");
  update();
};

document.getElementById("upgradeBtn").onclick = () => {
  modal.innerHTML = `
    <div class="modal-box">
      <h3>Upgrades</h3>
      <button onclick="buy()">Auto-Collector (10 scrap)</button>
    </div>`;
  modal.classList.remove("hidden");
};

window.buy = () => {
  if (scrap >= 10) {
    scrap -= 10;
    scrapRate += 1;
    log("Auto-collector installed. Efficiency increased.");
  }
  modal.classList.add("hidden");
  update();
};