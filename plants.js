'use strict';

const plants = [
  { name: 'Лунный росоцвет', habitat: 'прохладные лунные луга', property: 'собирает на листьях росу, которая светится до рассвета' },
  { name: 'Пепельный фонарник', habitat: 'остывшие склоны вулканов', property: 'накапливает дневное тепло и согревает семена ночью' },
  { name: 'Туманный колокольчик', habitat: 'сырые горные ущелья', property: 'улавливает капли тумана в чашечках своих цветков' },
  { name: 'Солёный парусник', habitat: 'ветреные морские берега', property: 'выводит избыток соли на края листьев в виде кристаллов' },
  { name: 'Сумеречный мох', habitat: 'тенистые лесные пещеры', property: 'мягко светится, когда воздух становится влажным' },
  { name: 'Песчаный водолист', habitat: 'сухие долины среди дюн', property: 'хранит редкую дождевую воду в толстых прозрачных листьях' }
];

function generate(random = Math.random) {
  const value = random();
  if (typeof value !== 'number' || !(value >= 0 && value < 1)) {
    throw new RangeError('random must return a number in [0, 1)');
  }
  return plants[Math.floor(value * plants.length)];
}

if (typeof module !== 'undefined') module.exports = { plants, generate };

if (typeof document !== 'undefined') {
  document.querySelector('#generate').addEventListener('click', () => {
    const plant = generate();
    for (const field of ['name', 'habitat', 'property']) {
      document.getElementById(field).textContent = plant[field];
    }
    document.querySelector('#placeholder').hidden = true;
    document.querySelector('#plant').hidden = false;
  });
}
