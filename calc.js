const form = document.getElementById('form');
const expenses = document.getElementById('expenses');
const result = document.getElementById('result');
const el = id => document.getElementById(id);

// Добавление новой строки расходов
el('add').addEventListener('click', () => {
  const row = document.createElement('div');
  row.className = 'row';
  row.innerHTML = '<input class="name" placeholder="Название" aria-label="Название расхода">' +
    '<input class="expense" type="number" inputmode="decimal" min="0" step="any" placeholder="руб/мес" aria-label="Сумма расхода">' +
    '<button type="button" class="remove" aria-label="Удалить расход">×</button>';
  row.querySelector('.remove').addEventListener('click', () => { row.remove(); result.hidden = true; });
  expenses.appendChild(row);
  result.hidden = true;
});

// Если данные изменили, старый результат прячем
form.addEventListener('input', () => { result.hidden = true; });

form.addEventListener('submit', event => {
  event.preventDefault();
  const income = Number(el('income').value);
  let spent = Number(el('savings').value); // отложенное тоже нельзя тратить
  expenses.querySelectorAll('.expense').forEach(i => { spent += Number(i.value); });

  const left = income - spent;
  const daily = Math.floor(left / 30);
  // «Немного превышает» = нехватка не больше 10% дохода
  const LIMIT = 0.1;

  let mood, lead, value, comment, alt;
  if (daily >= 1) {
    mood = 'happy'; alt = 'Весёлая жаба';
    lead = 'Такс, судя по моим подсчётам в день ты можешь тратить';
    value = daily.toLocaleString('ru-RU') + ' ₽';
    comment = 'Вижу, ты прожжённая жаба, так держать!';
  } else if (-left <= income * LIMIT + 0.001) {
    mood = 'think'; alt = 'Жаба недоумевает';
    lead = 'Такс, судя по моим подсчётам в день ты можешь тратить…';
    value = 'Монеток не осталось';
    comment = 'Твоя жабья казна выглядит не очень монетко-перспективной';
  } else {
    mood = 'angry'; alt = 'Недовольная жаба';
    lead = 'Ква-ква…';
    value = 'Твоих монеток не осталось';
    comment = 'Ты теперь должен вернуть долг зажиточной жабе';
  }
  el('lead').textContent = lead;
  el('value').textContent = value;
  el('comment').textContent = comment;
  el('mood').src = 'img/' + mood + '.png';
  el('mood').alt = alt;
  result.hidden = false;
  result.scrollIntoView({ behavior: 'smooth' });
});
