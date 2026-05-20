const state = {
  currentInput: '0',
  prevInput: '',
  operator: null,
  shouldResetScreen: false,
  history: [],
};

function formatDisplay(numStr) {
  const num = parseFloat(numStr);
  if (isNaN(num)) return numStr;

  let formatted = parseFloat(num.toPrecision(12)).toString();

  if (formatted.length > 14) {
    formatted = num.toExponential(6);
  }

  return formatted;
}

function compute(a, b, op) {
  switch (op) {
    case '+':
      return a + b;
    case '−':
      return a - b;
    case '×':
      return a * b;
    case '÷':
      if (b === 0) return 'Ошибка';
      return a / b;
    default:
      return b;
  }
}

export function inputDigit(digit) {
  if (state.shouldResetScreen) {
    state.currentInput = digit === '.' ? '0.' : digit;
    state.shouldResetScreen = false;
    return getState();
  }

  if (digit === '.') {
    if (state.currentInput.includes('.')) return getState();
    state.currentInput += '.';
    return getState();
  }

  if (state.currentInput.replace(/[^0-9]/g, '').length >= 12) return getState();

  state.currentInput =
    state.currentInput === '0' ? digit : state.currentInput + digit;

  return getState();
}

export function inputOperator(op) {
  const current = parseFloat(state.currentInput);

  if (state.operator && state.shouldResetScreen) {
    state.operator = op;
    return getState();
  }

  if (state.prevInput !== '' && !state.shouldResetScreen) {
    const prev = parseFloat(state.prevInput);
    const result = compute(prev, current, state.operator);

    if (result === 'Ошибка') {
      state.currentInput = 'Ошибка';
      state.prevInput = '';
      state.operator = null;
      return getState();
    }

    state.currentInput = formatDisplay(String(result));
  }

  state.prevInput = state.currentInput;
  state.operator = op;
  state.shouldResetScreen = true;

  return getState();
}

export function calculate() {
  if (!state.operator || state.prevInput === '') return getState();

  const a = parseFloat(state.prevInput);
  const b = parseFloat(state.currentInput);
  const result = compute(a, b, state.operator);

  const entry = `${state.prevInput} ${state.operator} ${state.currentInput} = ${result}`;
  state.history.unshift(entry);

  if (state.history.length > 10) {
    state.history.pop();
  }

  state.currentInput = result === 'Ошибка' ? 'Ошибка' : formatDisplay(String(result));
  state.prevInput = '';
  state.operator = null;
  state.shouldResetScreen = true;

  return getState();
}

export function clearAll() {
  state.currentInput = '0';
  state.prevInput = '';
  state.operator = null;
  state.shouldResetScreen = false;
  return getState();
}

export function deleteLast() {
  if (state.shouldResetScreen || state.currentInput === 'Ошибка') {
    state.currentInput = '0';
    state.shouldResetScreen = false;
    return getState();
  }

  state.currentInput =
    state.currentInput.length > 1
      ? state.currentInput.slice(0, -1)
      : '0';

  return getState();
}

export function toggleSign() {
  if (state.currentInput === '0' || state.currentInput === 'Ошибка') return getState();

  state.currentInput = state.currentInput.startsWith('-')
    ? state.currentInput.slice(1)
    : '-' + state.currentInput;

  return getState();
}

export function percent() {
  const num = parseFloat(state.currentInput);
  if (isNaN(num)) return getState();

  state.currentInput = formatDisplay(String(num / 100));
  return getState();
}

export function getState() {
  return { ...state, history: [...state.history] };
}