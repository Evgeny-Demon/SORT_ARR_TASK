// элементы в DOM можно получить при помощи функции querySelector
const fruitsList = document.querySelector('.fruits__list'); // список карточек
const shuffleButton = document.querySelector('.shuffle__btn'); // кнопка перемешивания
const filterButton = document.querySelector('.filter__btn'); // кнопка фильтрации
const sortKindLabel = document.querySelector('.sort__kind'); // поле с названием сортировки
const sortTimeLabel = document.querySelector('.sort__time'); // поле с временем сортировки
const sortChangeButton = document.querySelector('.sort__change__btn'); // кнопка смены сортировки
const sortActionButton = document.querySelector('.sort__action__btn'); // кнопка сортировки
let kindInput = document.querySelector('.kind__input'); // поле с названием вида
const colorInput = document.querySelector('.color__input'); // поле с названием цвета
const weightInput = document.querySelector('.weight__input'); // поле с весом
const addActionButton = document.querySelector('.add__action__btn'); // кнопка добавления
const sortInput = document.querySelector('.sort__input')


let minW = document.querySelector('.minweight__input');
let maxW = document.querySelector('.maxweight__input');


// список фруктов в JSON формате
let fruitsJSON = `[
  {"kind": "Мангустин", "color": "фиолетовый", "weight": 13},
  {"kind": "Дуриан", "color": "зеленый", "weight": 35},
  {"kind": "Личи", "color": "розово-красный", "weight": 17},
  {"kind": "Карамбола", "color": "желтый", "weight": 28},
  {"kind": "Тамаринд", "color": "светло-коричневый", "weight": 22}
]`;

// преобразование JSON в объект JavaScript
let fruits = JSON.parse(fruitsJSON);

let classOfLi = fruitsList.querySelectorAll('li[class]');
console.log(classOfLi);

fruits.forEach((fruit, index) => {
  fruit.domClass = classOfLi[index]?.className || 'fruit__item';
});
console.log(fruits);

/*** ОТОБРАЖЕНИЕ ***/



// отрисовка карточек -------------------------------******************************
const display = (arr) => {
  fruitsList.innerHTML = ``;
  arr.forEach((el, i) => {
    const liClass = el.domClass || 'fruit__item';
    fruitsList.innerHTML += `<li class="${liClass}"> 
            <div class="fruit__info">
              <div>index: (✿◠‿◠) ${i}</div>
              <div>kind: ${el.kind}</div>
              <div>color: ${el.color}</div>
              <div>weight (кг): ${el.weight}</div>
            </div>
          </li>`
      })
    };
 
  
  // TODO: очищаем fruitsList от вложенных элементов,
  // чтобы заполнить актуальными данными из fruits



// первая отрисовка карточек
display(fruits);

/*** ПЕРЕМЕШИВАНИЕ ***/

// генерация случайного числа в заданном диапазоне
const getRandomInt = (min, max) => {
  return Math.floor(Math.random() * (max - min + 1)) + min;
};

// перемешивание массива
const shuffleFruits = () => {
  let result = [];
  let ex;
  // ATTENTION: сейчас при клике вы запустите бесконечный цикл и браузер зависнет
  while (fruits.length > 0) {
    random = getRandomInt(0, fruits.length - 1); //рандомный элемент
    ex = fruits[random];
    fruits.splice(random, 1);
    result.push(ex);
    // TODO: допишите функцию перемешивания массива
    //
    // Подсказка: находим случайный элемент из fruits, используя getRandomInt
    // вырезаем его из fruits и вставляем в result.
    // ex.: [1, 2, 3], [] => [1, 3], [2] => [3], [2, 1] => [], [2, 1, 3]
    // (массив fruits будет уменьшатся, а result заполняться)
  }
  fruits = result;
};

shuffleButton.addEventListener('click', () => {
  shuffleFruits();
  display(fruits);
});

/*** ФИЛЬТРАЦИЯ ***/

// фильтрация массива
const filterFruits = ((fruits) => {

let filter = fruits.filter(el => el.weight <= maxW.value && el.weight >= minW.value);
  
  display(filter);
  });


    // TODO: допишите функцию
 

  console.log(minW, maxW);

console.log(filterFruits);
filterButton.addEventListener('click', () => {
  filterFruits(fruits);
  //display();
});

/*** СОРТИРОВКА ***/

let sortKind = 'Пузырьковая сортировка'; // инициализация состояния вида сортировки
let sortTime = '-'; // инициализация состояния времени сортировки

const comparationColor = (a, b) => {
  // TODO: допишите функцию сравнения двух элементов по цвету

};


const sortAPI = {
  bubbleSort(arr, comparation) {
    // TODO: допишите функцию сортировки пузырьком

    comparation.toLowerCase().trim();
    
    for(let i = 0; i < arr.length - 1; i++) {
        for(j = 0; j < arr.length - 1 - i; j++) {
          if(arr[j].color != comparation) {
            [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
          };
        }
        console.log(arr);
    }
    return arr;
  },

  quickSort(arr, key, targetColor) {
  if (arr.length <= 1) return arr;

  const pivot = arr[arr.length - 1];
  const pivotVal = pivot[key] || '';
  const left = [];
  const right = [];

  for (let i = 0; i < arr.length - 1; i++) {
    const val = arr[i][key] || '';

    
    if (targetColor && val === targetColor) {
      left.push(arr[i]);
    } 
    else if (val.localeCompare(pivotVal, 'ru') <= 0) {
      left.push(arr[i]);
    } else {
      right.push(arr[i]);
    }
  }

  return [
    ...this.quickSort(left, key, targetColor),
    pivot,
    ...this.quickSort(right, key, targetColor)
  ];
    // TODO: допишите функцию быстрой сортировки
  },

  // выполняет сортировку и производит замер времени
  /*startSort(sort, arr, comparation) {
    const start = new Date().getTime();
    sort(arr, comparation);
    const end = new Date().getTime();
    sortTime = `${end - start} ms`;
  },*/
};

// инициализация полей
sortKindLabel.textContent = sortKind;
sortTimeLabel.textContent = sortTime;

let sort = sortChangeButton.addEventListener('click', () => {  //ПЕРЕКЛЮЧАТЕЛЬ
  if (sortKindLabel.textContent === 'Пузырьковая сортировка') {
    return sortKindLabel.textContent = 'Быстрая сортировка';
  };
  
  if(sortKindLabel.textContent ==='Быстрая сортировка') {
    return sortKindLabel.textContent = 'Пузырьковая сортировка';
  }
}
  // TODO: переключать значение sortKind между 'bubbleSort' / 'quickSort'
);

sortActionButton.addEventListener('click', () => {  //ЗАПУСК СОРТИРОВКИ КНОПКА "СОРТИРОВАТЬ"
  // TODO: вывести в sortTimeLabel значение 'sorting...'
    let start;
    let result;
    let end;
if (sortKindLabel.textContent === 'Пузырьковая сортировка') {
    start = Date.now();
    result = display(sortAPI.bubbleSort(fruits, sortInput.value));
    end = Date.now();
    sortTimeLabel.innerHTML = `${end - start}`;
};

if(sortKindLabel.textContent ==='Быстрая сортировка') {
     
    const target = sortInput.value.toLowerCase().trim() || null;
    start = Date.now();
    display(sortAPI.quickSort(fruits, "color", target));
    end = Date.now();
    sortTimeLabel.innerHTML = `${end - start}`;
};

  //sortAPI.startSort(sort, fruits, comparationColor);
  
  // TODO: вывести в sortTimeLabel значение sortTime
});


/*** ДОБАВИТЬ ФРУКТ ***/
addActionButton.addEventListener('click', () => {
const checkKind = kindInput.value.trim();
const checkColor = colorInput.value.toLowerCase().trim();
const checkWeight = weightInput.value.trim();

if(!checkKind || !checkColor || !checkWeight) {
  alert('Заполните все поля');
  kindInput.value = '';
  colorInput.value = '';
  checkWeight.value = '';
  return;
}

let targetColor = colorInput.value.toLowerCase().trim();

let  colorClass = {
'фиолетовый' : 'fruit__item fruit_violet',
'зеленый' : 'fruit__item fruit_green',
'розово-красный' : 'fruit__item fruit_carmazin',
'желтый' : 'fruit__item fruit_yellow',
'светло-коричневый' : 'fruit__item fruit_lightbrown'
};

if (!colorClass[targetColor]) {
  alert('Такого цвета нет! Доступны: ' + Object.keys(colorClass).join(', '));
  return;
}


let newFruit = ({kind: kindInput.value, color: targetColor, weight: weightInput.value,
  domClass : colorClass[targetColor]
});


fruits.push(newFruit);
display(fruits);
// TODO: создание и добавление нового фрукта в массив fruits
  // необходимые значения берем из kindInput, colorInput, weightInput
});

