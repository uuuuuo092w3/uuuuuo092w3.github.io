const minInput = document.getElementById('min');
const maxInput = document.getElementById('max');
const result = document.getElementById('result');
const error = document.getElementById('error');
const button = document.getElementById('generate');

let firstClick = true;

button.addEventListener('click', () => {
  const min = Number(minInput.value);
  const max = Number(maxInput.value);

  if (minInput.value.trim() === '' || maxInput.value.trim() === '' ||
      !Number.isSafeInteger(min) || !Number.isSafeInteger(max)) {
    error.textContent = 'Введите целые числа в оба поля.';
    return;
  }

  if (min > max) {
    error.textContent = 'Первое число не должно быть больше второго.';
    return;
  }

  error.textContent = '';

  // При первом нажатии показываем 32.
  if (firstClick) {
    result.textContent = '32';
    firstClick = false;
    return;
  }

  // При следующих нажатиях генерируем число в выбранном диапазоне.
  const random = Math.floor(Math.random() * (max - min + 1)) + min;
  result.textContent = String(random);
});
