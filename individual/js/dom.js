const els = {
  display: document.getElementById('display'),
  expression: document.getElementById('expression'),
  historyList: document.getElementById('history-list'),
  historyPanel: document.getElementById('history-panel'),
};

export function renderDisplay(value) {
  els.display.textContent = value;

  const len = value.length;

  if (len > 10) {
    els.display.style.fontSize = '2rem';
  } else if (len > 7) {
    els.display.style.fontSize = '2.8rem';
  } else {
    els.display.style.fontSize = '3.6rem';
  }
}

export function renderExpression(prev, op) {
  els.expression.textContent = prev && op ? `${prev} ${op}` : '';
}

export function renderHistory(history) {
  if (!els.historyList) return;

  els.historyList.innerHTML = history.length
    ? history.map(entry => `<li class="history-item">${entry}</li>`).join('')
    : '<li class="history-empty">История пуста</li>';
}

export function animateButton(btn) {
  btn.classList.add('pressed');
  setTimeout(() => btn.classList.remove('pressed'), 150);
}

export function animateResult() {
  els.display.classList.add('result-pop');
  setTimeout(() => els.display.classList.remove('result-pop'), 300);
}

export function animateError() {
  els.display.classList.add('shake');
  setTimeout(() => els.display.classList.remove('shake'), 400);
}

export function toggleHistory() {
  els.historyPanel.classList.toggle('open');
}