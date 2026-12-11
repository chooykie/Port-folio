const grid = document.getElementById('projectGrid');
const emptyNote = document.getElementById('emptyNote');
const dialog = document.getElementById('projectDialog');
const dialogContent = document.getElementById('dialogContent');
const infoDialog = document.getElementById('infoDialog');
const avatarDialog = document.getElementById('avatarDialog');
const toast = document.getElementById('toast');

const safeText = (value = '') => String(value).replace(/[&<>"']/g, char => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#039;' }[char]));
const storage = {
  get(key, fallback) { try { const value = localStorage.getItem(key); return value === null ? fallback : JSON.parse(value); } catch { return fallback; } },
  set(key, value) { try { localStorage.setItem(key, JSON.stringify(value)); } catch {} }
};

const characterOptions = [
  { id:'astro', name:'ASTRO', role:'SPACE EXPLORER' }, { id:'droid', name:'DROID', role:'ROBOT COMPANION' },
  { id:'helmet', name:'HELMET', role:'BOUNTY HUNTER' }, { id:'alien', name:'ALIEN', role:'CREATIVE ALIEN' },
  { id:'pilot', name:'PILOT', role:'STAR PILOT' }, { id:'gold', name:'GOLD', role:'PROTOCOL UNIT' },
  { id:'wookiee', name:'WOOKIEE', role:'MAKER FRIEND' }, { id:'demon', name:'DEMON', role:'NIGHT CREATIVE' },
  { id:'dark-guard', name:'DARK GUARD', role:'VISUAL DEFENDER' }, { id:'white-guard', name:'WHITE GUARD', role:'QUEST GUARDIAN' },
  { id:'bear', name:'BEAR', role:'SOFT SKILLS' }, { id:'green-guard', name:'GREEN GUARD', role:'ORBIT PROTECTOR' },
  { id:'captain', name:'CAPTAIN', role:'MISSION LEAD' }, { id:'aqua', name:'AQUA', role:'DIGITAL CREATOR' },
  { id:'explorer', name:'EXPLORER', role:'CURIOUS MIND' }
];
const defaultCharacter = { id:'astro', name:'ASTRO', role:'SPACE EXPLORER' };
let selectedCharacter = { ...defaultCharacter, ...storage.get('creativeQuestCharacter', {}) };
const shipOptions = [
  { id:'pink-scout', name:'PINK SCOUT', role:'FAST & FEARLESS' }, { id:'gold-falcon', name:'GOLD FALCON', role:'ROYAL NAVIGATOR' },
  { id:'aqua-carrier', name:'AQUA CARRIER', role:'DEEP SPACE HAULER' }, { id:'red-striker', name:'RED STRIKER', role:'BOLD ATTACKER' },
  { id:'rainbow-wing', name:'RAINBOW WING', role:'COLOR PILOT' }, { id:'blue-hunter', name:'BLUE HUNTER', role:'QUIET SCOUT' },
  { id:'purple-comet', name:'PURPLE COMET', role:'DREAM CHASER' }, { id:'orange-burner', name:'ORANGE BURNER', role:'ENERGY BOOST' },
  { id:'silver-cruiser', name:'SILVER CRUISER', role:'STEADY EXPLORER' }, { id:'green-guardian', name:'GREEN GUARDIAN', role:'ORBIT KEEPER' }
];
const defaultShip = { id:'pink-scout', name:'PINK SCOUT', role:'FAST & FEARLESS' };
let selectedShip = { ...defaultShip, ...storage.get('creativeQuestShip', {}) };
let score = Number(storage.get('creativeQuestScore', 0)) || 0;
let foundSecrets = storage.get('creativeQuestSecrets', []);
if (!Array.isArray(foundSecrets)) foundSecrets = [];

function getCharacter() { return characterOptions.find(character => character.id === selectedCharacter.id) || defaultCharacter; }
function characterMarkup(character = getCharacter()) {
  return `<img class="selected-character" src="assets/images/characters/${safeText(character.id)}.png" alt="${safeText(character.name)} – ${safeText(character.role)}">`;
}
function renderCharacterPicker() {
  const picker = document.getElementById('characterPicker');
  picker.innerHTML = characterOptions.map((character, index) => `<button class="character-option${character.id === selectedCharacter.id ? ' active' : ''}" data-character="${character.id}" type="button" aria-label="${safeText(character.name)} auswählen"><span class="character-option-art"><img src="assets/images/characters/${safeText(character.id)}.png" alt=""></span><b>${safeText(character.name)}</b><small>${safeText(character.role)}</small><em>${String(index + 1).padStart(2, '0')}</em></button>`).join('');
  picker.querySelectorAll('[data-character]').forEach(button => button.addEventListener('click', () => {
    selectedCharacter = { ...getCharacter(), ...(characterOptions.find(character => character.id === button.dataset.character) || {}) };
    renderCharacterPicker();
    document.getElementById('creatorPreview').innerHTML = characterMarkup();
    document.getElementById('previewName').textContent = selectedCharacter.name;
  }));
}
function updateAvatarViews() {
  const character = getCharacter();
  document.querySelectorAll('.avatar-mirror').forEach(node => { node.innerHTML = characterMarkup(character); });
  document.getElementById('hudPlayerName').textContent = character.name;
  document.getElementById('profileName').textContent = character.name;
  document.getElementById('previewName').textContent = character.name;
}
function getShip() { return shipOptions.find(ship => ship.id === selectedShip.id) || defaultShip; }
function shipMarkup(ship = getShip(), className = 'selected-ship') {
  return `<img class="${className}" src="assets/images/ships/${safeText(ship.id)}.png" alt="${safeText(ship.name)} – ${safeText(ship.role)}">`;
}
function renderShipPicker() {
  const picker = document.getElementById('shipPicker');
  picker.innerHTML = shipOptions.map((ship, index) => `<button class="ship-option${ship.id === selectedShip.id ? ' active' : ''}" data-ship="${ship.id}" type="button" aria-label="${safeText(ship.name)} auswählen"><span class="ship-option-art"><img src="assets/images/ships/${safeText(ship.id)}.png" alt=""></span><b>${safeText(ship.name)}</b><small>${safeText(ship.role)}</small><em>${String(index + 1).padStart(2, '0')}</em></button>`).join('');
  picker.querySelectorAll('[data-ship]').forEach(button => button.addEventListener('click', () => {
    selectedShip = { ...getShip(), ...(shipOptions.find(ship => ship.id === button.dataset.ship) || {}) };
    renderShipPicker();
    document.getElementById('shipPreview').innerHTML = shipMarkup();
    document.getElementById('previewShipName').textContent = selectedShip.name;
  }));
}
function updateShipView() {
  const shipNode = document.getElementById('pixelCar');
  if (shipNode) shipNode.innerHTML = shipMarkup(getShip(), 'road-ship-sprite');
}

function updateHud() {
  document.getElementById('scoreValue').textContent = String(score).padStart(4, '0');
  document.getElementById('secretCount').textContent = `${foundSecrets.length}/6`;
  const achievement = document.getElementById('secretAchievement');
  if (foundSecrets.length >= 3) {
    achievement.classList.add('unlocked');
    achievement.querySelector('span').textContent = '🌟';
    achievement.querySelector('small').textContent = `${foundSecrets.length}/6 hidden pixels found`;
  }
}
function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove('show'), 2300);
}
function award(points, message) {
  score += points;
  storage.set('creativeQuestScore', score);
  updateHud();
  showToast(`${message} +${points} SCORE ✦`);
}
function collectSecret(button) {
  const id = button.dataset.secret;
  if (!id || foundSecrets.includes(id)) { showToast('ALREADY LOGGED · KEEP EXPLORING ✦'); return; }
  foundSecrets.push(id);
  storage.set('creativeQuestSecrets', foundSecrets);
  button.classList.add('found');
  award(25, 'SECRET FOUND!');
}
document.querySelectorAll('.secret-object').forEach(button => {
  if (foundSecrets.includes(button.dataset.secret)) button.classList.add('found');
  button.addEventListener('click', () => collectSecret(button));
});
document.getElementById('secretStar').addEventListener('click', () => award(5, 'BONUS STAR!'));

function openAvatarEditor() {
  document.getElementById('creatorPreview').innerHTML = characterMarkup();
  document.getElementById('previewName').textContent = getCharacter().name;
  renderCharacterPicker();
  avatarDialog.showModal();
}
document.getElementById('openAvatar').addEventListener('click', openAvatarEditor);
document.getElementById('heroLoadoutButton').addEventListener('click', openAvatarEditor);
document.getElementById('avatarClose').addEventListener('click', () => avatarDialog.close());
avatarDialog.addEventListener('click', event => { if (event.target === avatarDialog) avatarDialog.close(); });
document.getElementById('saveAvatar').addEventListener('click', () => {
  storage.set('creativeQuestCharacter', selectedCharacter);
  updateAvatarViews();
  avatarDialog.close();
  award(10, 'PILOT SELECTED!');
});
const shipDialog = document.getElementById('shipDialog');
function openShipEditor() {
  document.getElementById('shipPreview').innerHTML = shipMarkup();
  document.getElementById('previewShipName').textContent = getShip().name;
  renderShipPicker();
  shipDialog.showModal();
}
document.getElementById('openShipFromAvatar').addEventListener('click', () => { avatarDialog.close(); openShipEditor(); });
document.getElementById('shipClose').addEventListener('click', () => shipDialog.close());
shipDialog.addEventListener('click', event => { if (event.target === shipDialog) shipDialog.close(); });
document.getElementById('saveShip').addEventListener('click', () => {
  storage.set('creativeQuestShip', selectedShip);
  updateShipView();
  shipDialog.close();
  award(10, 'SHIP SELECTED!');
});

function renderProjects(filter = 'all') {
  const shown = projects.filter(project => filter === 'all' || project.category === filter);
  grid.innerHTML = shown.map((project, index) => `<button class="project-card" type="button" data-id="${safeText(project.id)}" style="--delay:${index * 65}ms"><span class="project-image-wrap"><img src="${safeText(project.image)}" alt="${safeText(project.title)}" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.hidden=false"><span class="image-fallback" hidden>ADD<br>PROJECT<br>IMAGE</span><span class="project-number">QUEST_${String(index + 1).padStart(2, '0')}</span><span class="project-open">↗</span></span><span class="project-info"><span class="project-type">${safeText(project.type)} · ${safeText(project.year)}</span><span class="project-title">${safeText(project.title)}</span><span class="project-cta">OPEN MISSION FILE +</span></span></button>`).join('');
  emptyNote.hidden = shown.length > 0;
  grid.querySelectorAll('.project-card').forEach(card => card.addEventListener('click', () => openProject(card.dataset.id)));
}

function openProject(id) {
  const project = projects.find(item => item.id === id);
  if (!project) return;
  dialogContent.innerHTML = `<p class="tiny-label">MISSION FILE / ${safeText(project.year)} / ${safeText(project.type)}</p><h2>${safeText(project.title)}</h2><img class="dialog-image" src="${safeText(project.image)}" alt="${safeText(project.title)}" onerror="this.style.display='none'"><p>${safeText(project.description)}</p><div class="dialog-meta"><b>MY ROLE</b><span>${safeText(project.role)}</span></div><div class="dialog-meta"><b>TOOLS</b><span>${safeText(project.tools)}</span></div><div class="dialog-meta"><b>NOTE</b><span>${safeText(project.note)}</span></div>`;
  dialog.showModal();
  award(2, 'MISSION OPENED!');
}
document.getElementById('dialogClose').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
document.getElementById('filters').addEventListener('click', event => {
  const button = event.target.closest('[data-filter]');
  if (!button) return;
  document.querySelectorAll('.filter').forEach(item => item.classList.toggle('active', item === button));
  renderProjects(button.dataset.filter);
});

const journeyDetails = {
  beginning: ['PLANET 01 · THE BEGINNING', 'Erste kreative Wege', 'Hier kannst du deine früheren schulischen und gestalterischen Erfahrungen ergänzen. Trage später konkrete Stationen, Zeiträume und Beispiele ein, die du im Gespräch belegen kannst.'],
  digital: ['PLANET 02 · DIGITAL SKILLS', 'Web & Gestaltung', 'Praktische Erfahrungen mit TYPO3, WordPress, HTML, CSS, JavaScript, PHP und weiteren Web-Technologien. Beschreibe hier gern ein konkretes Projekt und was genau dein eigener Anteil war.'],
  apprenticeship: ['PLANET 03 · 2023–2025', 'Fachinformatikerin für Anwendungsentwicklung', 'Ausbildung bei einer Web-/Werbeagentur vom 01.12.2023 bis 12.05.2025. Nenne in deiner Bewerbung transparent, dass das Ausbildungsverhältnis vor dem regulären Abschluss endete.'],
  school: ['PLANET 04 · 2026–2027', '1BKFH Technische Physik', 'Aktuell besuchst du das Einjährige Berufskolleg zum Erwerb der Fachhochschulreife mit Schwerpunkt Technische Physik an der Steinbeis-Schule.'],
  next: ['UNKNOWN SIGNAL · 05', 'Geheimes Kapitel', 'Ein noch unbekannter Abschnitt deiner Reise. Dieses Kapitel bleibt bewusst offen und wird erst durch das Entschlüsseln des Signals sichtbar.']
};

const riddleDialog = document.getElementById('riddleDialog');
const riddleForm = document.getElementById('riddleForm');
const riddleAnswer = document.getElementById('riddleAnswer');
const riddleFeedback = document.getElementById('riddleFeedback');
const riddleUnlocked = document.getElementById('riddleUnlocked');
function openNextOrbit() {
  const orbitUnlocked = storage.get('creativeQuestNextOrbit', false) === true;
  riddleUnlocked.hidden = !orbitUnlocked;
  riddleForm.hidden = orbitUnlocked;
  document.getElementById('riddleTitle').innerHTML = orbitUnlocked ? 'SECRET <span class="gradient-text">ORBIT.</span>' : '𓂀 𓆣 𓇼 𓊖';
  document.querySelector('.final-orbit .alien-glyphs').textContent = orbitUnlocked ? 'SECRET ORBIT' : '𓂀 𓆣 𓇼 𓊖';
  riddleFeedback.textContent = 'WAITING FOR INPUT...';
  riddleAnswer.value = '';
  riddleDialog.showModal();
}
document.querySelectorAll('[data-detail="next"]').forEach(button => button.addEventListener('click', event => {
  event.preventDefault(); openNextOrbit();
}));
document.getElementById('riddleClose').addEventListener('click', () => riddleDialog.close());
riddleDialog.addEventListener('click', event => { if (event.target === riddleDialog) riddleDialog.close(); });
riddleForm.addEventListener('submit', event => {
  event.preventDefault();
  const answer = riddleAnswer.value.trim().toLocaleUpperCase('de-DE').replace(/[^A-ZÄÖÜ]/g, '');
  if (answer === 'MUT') {
    storage.set('creativeQuestNextOrbit', true);
    riddleForm.hidden = true; riddleUnlocked.hidden = false;
    riddleFeedback.textContent = 'SIGNAL VERIFIED.';
    document.getElementById('riddleTitle').innerHTML = 'SECRET <span class="gradient-text">ORBIT.</span>';
    document.querySelector('.final-orbit .alien-glyphs').textContent = 'SECRET ORBIT';
    document.querySelector('.final-orbit .checkpoint-card p').textContent = 'SIGNAL DECODED · ACCESS GRANTED';
    document.querySelector('.final-orbit').classList.add('reached', 'orbit-unlocked');
    award(25, 'NEXT ORBIT UNLOCKED!');
  } else { riddleFeedback.textContent = 'SIGNAL NOT RECOGNIZED. TRY AGAIN.'; riddleAnswer.focus(); }
});
document.querySelectorAll('.checkpoint-more').forEach(button => button.addEventListener('click', () => {
  if (button.dataset.detail === 'next') return;
  const detail = journeyDetails[button.dataset.detail];
  if (!detail) return;
  document.getElementById('infoEyebrow').textContent = detail[0];
  document.getElementById('infoTitle').textContent = detail[1];
  document.getElementById('infoText').textContent = detail[2];
  infoDialog.showModal();
}));
document.querySelectorAll('.checkpoint-trigger').forEach(button => button.addEventListener('click', () => {
  if (button.dataset.detail === 'next') return;
  const detail = journeyDetails[button.dataset.detail];
  if (!detail) return;
  document.getElementById('infoEyebrow').textContent = detail[0];
  document.getElementById('infoTitle').textContent = detail[1];
  document.getElementById('infoText').textContent = detail[2];
  infoDialog.showModal();
}));
document.getElementById('infoClose').addEventListener('click', () => infoDialog.close());
infoDialog.addEventListener('click', event => { if (event.target === infoDialog) infoDialog.close(); });

const skillDetails = {
  design: ['DESIGN & VISUALS', 'Gestaltung, Layout, Typografie und visuelle Konzepte. Ergänze hier später Programme und konkrete Arbeitsbeispiele.'],
  web: ['WEB & DIGITAL', 'Erfahrungen mit HTML, CSS, JavaScript, WordPress und TYPO3. Zeige am besten Screenshots und Links zu eigenen Websites.'],
  three: ['3D & EXPERIMENTS', 'Blender und Three.js – ergänze hier, welche Modelle, Szenen oder interaktiven Experimente du selbst umgesetzt hast.'],
  making: ['MAKING THINGS', 'Analoge Experimente wie Mixed Media, Kinusaiga, Häkeln und textile Gestaltung.'],
  code: ['DEVELOPMENT', 'Grundlagen und praktische Erfahrung mit PHP, Python, Git und APIs. Zeige nur Technologien, die du im Projekt tatsächlich eingesetzt hast.']
};
document.querySelectorAll('.inventory-item').forEach(button => button.addEventListener('click', () => {
  const detail = skillDetails[button.dataset.skill];
  document.getElementById('infoEyebrow').textContent = 'INVENTORY ITEM / INSPECT';
  document.getElementById('infoTitle').textContent = detail[0];
  document.getElementById('infoText').textContent = detail[1];
  infoDialog.showModal();
}));

const road = document.getElementById('roadWorld');
const ship = document.getElementById('pixelCar');
const roadPath = document.querySelector('.space-route');
let pathLength = 0;
function positionShip() {
  if (!road || !roadPath) return;
  const rect = road.getBoundingClientRect();
  const viewport = window.innerHeight;
  const start = viewport * 0.78;
  const end = -rect.height * 0.18;
  const progress = Math.max(0, Math.min(1, (start - rect.top) / (rect.height + start + end)));
  if (!pathLength) pathLength = roadPath.getTotalLength();
  const distance = pathLength * progress;
  const point = roadPath.getPointAtLength(distance);
  const ahead = roadPath.getPointAtLength(Math.min(pathLength, distance + 3));
  const angle = Math.atan2(ahead.y - point.y, ahead.x - point.x) * 180 / Math.PI;
  ship.style.left = `${point.x / 1000 * road.clientWidth}px`;
  ship.style.top = `${point.y / 1550 * road.clientHeight}px`;
  ship.style.setProperty('--ship-angle', `${angle + 90}deg`);
  document.querySelectorAll('.checkpoint').forEach((checkpoint, index) => checkpoint.classList.toggle('reached', progress > [0.08, 0.27, 0.46, 0.65, 0.84][index]));
}
let scrollFrame;
window.addEventListener('scroll', () => { cancelAnimationFrame(scrollFrame); scrollFrame = requestAnimationFrame(positionShip); }, { passive: true });
window.addEventListener('resize', () => { pathLength = 0; positionShip(); });

const starSpots = [[12,12],[31,18],[78,11],[90,24],[18,31],[63,36],[86,43],[8,53],[44,57],[78,63],[22,74],[91,78],[48,88],[71,94]];
function renderInteractiveStars() {
  const layer = document.getElementById('interactiveStars');
  if (!layer) return;
  layer.innerHTML = starSpots.map((spot, index) => `<button class="click-star" type="button" style="left:${spot[0]}%;top:${spot[1]}%" aria-label="Stern ${index + 1} aktivieren"><span>✦</span></button>`).join('');
  layer.querySelectorAll('.click-star').forEach(star => star.addEventListener('click', () => {
    if (star.classList.contains('spent')) return;
    star.classList.add('burst', 'spent');
    award(8, 'PIXEL STAR BLAST!');
    setTimeout(() => star.classList.remove('burst'), 720);
  }));
}

let brandClicks = 0;
document.querySelector('.brand').addEventListener('click', event => { event.preventDefault(); brandClicks += 1; if (brandClicks >= 3) { award(15, 'BRAND EASTER EGG!'); brandClicks = 0; } else document.getElementById('start').scrollIntoView({ behavior: 'smooth' }); });
document.getElementById('soundToggle').addEventListener('click', event => {
  const button = event.currentTarget;
  const enabled = button.getAttribute('aria-pressed') !== 'true';
  button.setAttribute('aria-pressed', String(enabled));
  button.textContent = enabled ? '♫ SOUND: ON' : '♫ SOUND: OFF';
  showToast(enabled ? 'SOUND MODE ENABLED · VISUAL ONLY' : 'SOUND: OFF');
});

updateAvatarViews();
updateShipView();
updateHud();
renderProjects();
renderInteractiveStars();
positionShip();
