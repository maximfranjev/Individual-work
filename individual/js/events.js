import {
  inputDigit,
  inputOperator,
  calculate,
  clearAll,
  deleteLast,
  toggleSign,
  percent,
  getState,
} from './calculator.js';

import {
  renderDisplay,
  renderExpression,
  renderHistory,
  animateButton,
  animateResult,
  animateError,
  toggleHistory,
} from './dom.js';

function applyState(newState, isResult = false) {
  renderDisplay(newState.currentInput);
  renderExpression(newState.prevInput, newState.operator);
  renderHistory(newState.history);

  if (newState.currentInput === 'Ошибка') {
    animateError();
  } else if (isResult) {
    animateResult();
  }
}

function handleButtonClick(e) {
  const btn = e.target.closest('[data-action]');
  if (!btn) return;

  animateButton(btn);

  const action = btn.dataset.action;
  const value = btn.dataset.value;

  let newState;
  let isResult = false;

  switch (action) {
    case 'digit':
      newState = inputDigit(value);
      break;
    case 'operator':
      newState = inputOperator(value);
      break;
    case 'calculate':
      newState = calculate();
      isResult = true;
      break;
    case 'clear':
      newState = clearAll();
      break;
    case 'delete':
      newState = deleteLast();
      break;
    case 'sign':
      newState = toggleSign();
      break;
    case 'percent':
      newState = percent();
      break;
    case 'history':
      toggleHistory();
      return;
    default:
      return;
  }

  if (newState) {
    applyState(newState, isResult);
  }
}

const KEY_MAP = {
  '0': () => inputDigit('0'),
  '1': () => inputDigit('1'),
  '2': () => inputDigit('2'),
  '3': () => inputDigit('3'),
  '4': () => inputDigit('4'),
  '5': () => inputDigit('5'),
  '6': () => inputDigit('6'),
  '7': () => inputDigit('7'),
  '8': () => inputDigit('8'),
  '9': () => inputDigit('9'),
  '.': () => inputDigit('.'),
  ',': () => inputDigit('.'),
  '+': () => inputOperator('+'),
  '-': () => inputOperator('−'),
  '*': () => inputOperator('×'),
  '/': () => inputOperator('÷'),
  'Enter': calculate,
  '=': calculate,
  'Backspace': deleteLast,
  'Escape': clearAll,
  '%': percent,
};

function handleKeydown(e) {
  if (e.key === '/') {
    e.preventDefault();
  }

  const action = KEY_MAP[e.key];
  if (!action) return;

  const isResult = e.key === 'Enter' || e.key === '=';
  const newState = action();

  const selector = `[data-value="${e.key}"], [data-key="${e.key}"]`;
  const btn = document.querySelector(selector);

  if (btn) {
    animateButton(btn);
  }

  applyState(newState, isResult);
}

export function initEvents() {
  const grid = document.getElementById('button-grid');

  if (grid) {
    grid.addEventListener('click', handleButtonClick);
  }

  document.addEventListener('keydown', handleKeydown);

  applyState(getState());
}