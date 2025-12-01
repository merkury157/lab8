// Отримуємо елементи з HTML за їх ID
const input1 = document.getElementById('num1');
const input2 = document.getElementById('num2');
const resultText = document.getElementById('resultText');

// Отримуємо кнопки
const addBtn = document.getElementById('addBtn');
const subBtn = document.getElementById('subBtn');
const mulBtn = document.getElementById('mulBtn');
const divBtn = document.getElementById('divBtn');

// Функція для перевірки даних та обчислень
function calculate(operation) {
    // 1. Отримуємо значення з полів
    const val1 = input1.value.trim(); // trim видаляє пробіли по краях
    const val2 = input2.value.trim();

    // 2. Перевірка на пусті поля
    if (val1 === '' || val2 === '') {
        resultText.textContent = "Помилка: Заповніть обидва поля!";
        resultText.classList.add('error'); // Робимо текст червоним
        return; // Зупиняємо функцію
    }

    // 3. Перетворюємо рядки в числа
    const number1 = Number(val1);
    const number2 = Number(val2);

    // 4. Перевірка: чи введено коректні числа (не букви)
    if (isNaN(number1) || isNaN(number2)) {
        resultText.textContent = "Помилка: Введіть тільки цифри!";
        resultText.classList.add('error');
        return;
    }

    // Якщо дійшли сюди - дані правильні, знімаємо червоний колір
    resultText.classList.remove('error');

    let result;

    // 5. Виконуємо математичну дію
    switch (operation) {
        case '+':
            result = number1 + number2;
            break;
        case '-':
            result = number1 - number2;
            break;
        case '*':
            result = number1 * number2;
            break;
        case '/':
            if (number2 === 0) {
                resultText.textContent = "Помилка: Ділення на нуль!";
                resultText.classList.add('error');
                return;
            }
            result = number1 / number2;
            break;
    }

    // 6. Заокруглення (якщо число не ціле, залишаємо 2 знаки після коми)
    // Number.isInteger перевіряє, чи ціле число
    if (!Number.isInteger(result)) {
        result = result.toFixed(2);
    }

    // 7. Виводимо результат
    resultText.textContent = `Результат: ${result}`;
}

// Додаємо слухачів подій на кнопки (коли клікаємо - запускаємо функцію)
addBtn.addEventListener('click', () => calculate('+'));
subBtn.addEventListener('click', () => calculate('-'));
mulBtn.addEventListener('click', () => calculate('*'));
divBtn.addEventListener('click', () => calculate('/'));