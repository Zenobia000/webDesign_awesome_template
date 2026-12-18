// The lesson is available independently of the practical guide.
const experienceTabs = [...document.querySelectorAll('.exp-tab')];
let experienceIndex = 0;
function selectExperience(index, focus = false) {
  experienceIndex = index;
  experienceTabs.forEach((tab, i) => {
    const active = i === index;
    tab.setAttribute('aria-selected', String(active));
    tab.tabIndex = active ? 0 : -1;
    document.getElementById(tab.getAttribute('aria-controls')).hidden = !active;
  });
  document.querySelector('#exp-progress').textContent = `體驗 ${index + 1}／${experienceTabs.length}`;
  document.querySelector('#next-experience').textContent = index === experienceTabs.length - 1 ? '看看怎麼做網站 ↓' : '再試一個體驗 →';
  if (focus) experienceTabs[index].focus();
}
experienceTabs.forEach((tab, index) => {
  tab.addEventListener('click', () => selectExperience(index));
  tab.addEventListener('keydown', event => {
    const keys = {ArrowLeft: (index + 2) % 3, ArrowRight: (index + 1) % 3, Home: 0, End: 2};
    if (!(event.key in keys)) return;
    event.preventDefault();
    selectExperience(keys[event.key], true);
  });
});
document.querySelector('#next-experience').addEventListener('click', () => {
  if (experienceIndex < experienceTabs.length - 1) selectExperience(experienceIndex + 1, true);
  else location.hash = 'framework';
});
const stores = [...document.querySelectorAll('[data-store]')];
stores.forEach(store => store.addEventListener('click', () => {
  stores.forEach(choice => choice.setAttribute('aria-pressed', String(choice === store)));
  document.querySelector('#look-feedback').textContent = store.dataset.store === 'a'
    ? '你可能喜歡直接看到資訊。清楚的店名、文字與照片會幫助客人理解這家店，這就是門面的作用。'
    : '你可能被咖啡照片、大標題和有一致感的配色吸引。客人第一眼就知道店家在賣什麼，也容易記住品牌。';
}));
const beanButton = document.querySelector('#open-beans');
const beanMenu = document.querySelector('#demo-beans');
beanButton.addEventListener('click', () => {
  const open = beanMenu.hidden;
  beanMenu.hidden = !open;
  beanButton.setAttribute('aria-expanded', String(open));
  document.querySelector('#flow-feedback').textContent = open
    ? '你用一次點擊就找到店名下的豆單、風味和價格。把客人要做的事放在容易找到的位置，就是順暢的體驗。'
    : '點「看本週豆單」可以再次看到商品資訊。';
  if (open) {
    beanMenu.querySelector('h4').focus({preventScroll: true});
    beanMenu.scrollIntoView({block: 'nearest'});
  }
});
const tastes = {
  milk: ['巷口日常｜NT$380', '中深焙的堅果與焦糖風味，適合加牛奶做拿鐵。'],
  pour: ['耶加雪菲｜NT$480', '淺焙的茉莉花、檸檬和紅茶風味，適合清爽的手沖。'],
  new: ['哥倫比亞 薇拉｜NT$420', '中焙、風味均衡，可以當成第一次挑單品豆的起點。']
};
const tasteButtons = [...document.querySelectorAll('[data-taste]')];
tasteButtons.forEach(button => button.addEventListener('click', () => {
  tasteButtons.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
  const [name, reason] = tastes[button.dataset.taste];
  const title = document.createElement('strong');
  title.textContent = name;
  document.querySelector('#taste-result').replaceChildren(title, document.createTextNode(reason));
  document.querySelector('#care-feedback').textContent = '你只要說出平常的喝法，就能得到具體建議。把專業知識變成客人需要的幫助，就能讓人感受到用心。';
}));

// Keep the same progress storage and task identifiers as the earlier workshop.
const tasks = [...document.querySelectorAll('.task')];
const nodes = [...document.querySelectorAll('.node')];
const phaseButtons = [...document.querySelectorAll('.phase-button')];
const phaseLists = [...document.querySelectorAll('.phase-steps')];
const phaseTasks = phaseLists.map(list => [...list.querySelectorAll('.node')].map(node => document.querySelector(node.hash)));
const storageKey = 'atlas-coffee-workshop-route-v2';
let saved = {completed: {}, active: 's1'};
try {
  const stored = JSON.parse(localStorage.getItem(storageKey));
  if (stored && stored.completed) saved = stored;
  else {
    const legacy = JSON.parse(localStorage.getItem('atlas-coffee-workshop-progress')) || {};
    const formerGroups = {s1:['s1'],s2:['s2'],s3:['s3'],s4:['s4','moodboard','direction'],s5:['s5'],s6:['s6','design-return'],build:['build','verify']};
    for (const [group, ids] of Object.entries(formerGroups)) if (legacy[group] === true) {
      ids.forEach(id => saved.completed[id] = 'done');
      if (group === 's4') saved.completed['research-cli'] = 'skipped';
    }
    saved.active = tasks.find(task => !saved.completed[task.id])?.id || 'verify';
  }
} catch {}
const taskFor = id => tasks.find(task => task.id === id);
const completed = task => ['done','skipped'].includes(saved.completed[task.id]);
let active = taskFor(saved.active) || tasks[0];
function save() {
  try { localStorage.setItem(storageKey, JSON.stringify(saved)); } catch {}
}
function renderPractice() {
  const index = tasks.indexOf(active);
  const phase = phaseTasks.findIndex(group => group.includes(active));
  const currentGroup = phaseTasks[phase];
  const finishedPhases = phaseTasks.filter(group => group.every(completed)).length;
  document.querySelector('#progress-text').value = `完成 ${finishedPhases}／${phaseTasks.length}`;
  const progress = document.querySelector('#progress-bar');
  progress.max = phaseTasks.length;
  progress.value = finishedPhases;
  const phaseName = phaseButtons[phase].querySelector('b').textContent;
  const state = saved.completed[active.id];
  document.querySelector('#current-step').textContent = `${phaseName} · ${currentGroup.indexOf(active) + 1}／${currentGroup.length}${state === 'done' ? ' · 已完成' : state === 'skipped' ? ' · 已略過' : ''}`;
  tasks.forEach(task => { task.hidden = task !== active; });
  phaseLists.forEach((list, i) => { list.hidden = i !== phase; });
  phaseButtons.forEach((button, i) => {
    const group = phaseTasks[i];
    const done = group.filter(completed).length;
    button.querySelector('.phase-count').textContent = done === group.length ? '✓ 完成' : `${done}/${group.length}`;
    button.toggleAttribute('data-done', done === group.length);
    if (i === phase) button.setAttribute('aria-current', 'step');
    else button.removeAttribute('aria-current');
  });
  nodes.forEach(node => {
    const task = taskFor(node.hash.slice(1));
    node.dataset.state = saved.completed[task.id] || '';
    if (task === active) node.setAttribute('aria-current', 'step');
    else node.removeAttribute('aria-current');
  });
  active.querySelector('.prev').disabled = index === 0;
  active.querySelector('.undo').hidden = !state;
  active.querySelector('.complete').textContent = index === tasks.length - 1 ? '我的網站做好了 ✓' : '我做到了，下一步 →';
  document.querySelector('#finish').hidden = !tasks.every(completed);
  saved.active = active.id;
  save();
}
function showMode(practice) {
  document.querySelector('#mindset').hidden = practice;
  document.querySelector('#practice').hidden = !practice;
  document.querySelector('#mindset-link').toggleAttribute('aria-current', !practice);
  document.querySelector('#practice-link').toggleAttribute('aria-current', practice);
  document.querySelector(practice ? '#practice-link' : '#mindset-link').setAttribute('aria-current', 'page');
  const skip = document.querySelector('.skip');
  skip.href = practice ? '#workspace' : '#experience';
  skip.textContent = practice ? '跳到目前操作' : '跳到體驗';
}
function selectTask(task, focus = true) {
  active = task;
  renderPractice();
  if (focus) {
    active.querySelector('h2').focus({preventScroll: true});
    document.querySelector('#workspace').scrollIntoView({block:'start'});
  }
}
function go(task) {
  if (!task) return;
  if (location.hash === '#' + task.id) selectTask(task);
  else location.hash = task.id;
}
phaseButtons.forEach((button, index) => button.addEventListener('click', () => {
  const group = phaseTasks[index];
  go(group.includes(active) ? active : group.find(task => !completed(task)) || group[0]);
}));
for (const task of tasks) {
  task.querySelector('.prev').addEventListener('click', () => go(tasks[tasks.indexOf(task) - 1]));
  const complete = state => {
    saved.completed[task.id] = state;
    save();
    const next = tasks[tasks.indexOf(task) + 1] || tasks.find(item => !completed(item));
    if (next) go(next);
    else {
      renderPractice();
      document.querySelector('#finish').scrollIntoView({block:'nearest'});
    }
  };
  task.querySelector('.complete').addEventListener('click', () => complete('done'));
  task.querySelector('.skip-task')?.addEventListener('click', () => complete('skipped'));
  task.querySelector('.undo').addEventListener('click', () => {
    delete saved.completed[task.id];
    renderPractice();
  });
}
function readHash(focus = true) {
  const hash = location.hash.slice(1);
  const task = taskFor(hash);
  const practice = !!task || ['practice','map','workspace','before'].includes(hash);
  showMode(practice);
  if (practice) {
    if (task) selectTask(task, focus);
    else {
      renderPractice();
      if (hash === 'before') document.querySelector('#before').open = true;
      if (hash === 'practice') window.scrollTo(0,0);
      else document.getElementById(hash)?.scrollIntoView({block:'start'});
    }
  } else if (!hash || hash === 'mindset') window.scrollTo(0,0);
  else if (['experience','framework'].includes(hash)) document.getElementById(hash).scrollIntoView({block:'start'});
}
window.addEventListener('hashchange', () => readHash());
readHash(false);
// Keep the Atlas workspace in its existing named tab, so returning to the lesson is simple.
if (!window.name) window.name = 'atlas-workshop-guide';
document.querySelector('#file-mode').hidden = location.protocol !== 'file:';
for (const button of document.querySelectorAll('[data-copy]')) {
  const original = button.textContent;
  button.addEventListener('click', async () => {
    const source = document.getElementById(button.dataset.copy);
    try {
      await navigator.clipboard.writeText(source.textContent.trim());
      button.textContent = '已複製';
    } catch {
      for (let parent = source.parentElement; parent; parent = parent.parentElement) {
        if (parent.matches('details')) parent.open = true;
      }
      const range = document.createRange();
      range.selectNodeContents(source);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      button.textContent = '已選取，請手動複製';
    }
    clearTimeout(button.copyTimer);
    button.copyTimer = setTimeout(() => { button.textContent = original; }, 1800);
  });
}
