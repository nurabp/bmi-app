// server.js

// 1. Подключение Express
const express = require('express');
const app = express();
const port = 3000;

// *******************************************************
// НОВОЕ: Импортируем функции из нашего модуля
// *******************************************************
const { getBmiResult, calculateBmi } = require('./utils/bmiCalculator');

// 2. Middleware для обработки данных из HTML-формы
app.use(express.urlencoded({ extended: true }));

// ===============================================
// 3. GET /: Маршрут для отображения формы ввода
// ===============================================
app.get('/', (req, res) => {
    // HTML-код формы с базовой стилизацией
    const formHtml = `
        <!DOCTYPE html>
        <html lang="ru">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Калькулятор ИМТ</title>
            <style>
                body { font-family: Arial, sans-serif; background-color: #f4f4f9; display: flex; justify-content: center; align-items: center; height: 100vh; margin: 0; }
                .container { background: white; padding: 25px; border-radius: 8px; box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1); width: 100%; max-width: 400px; }
                h1 { text-align: center; color: #333; }
                label { display: block; margin-bottom: 8px; font-weight: bold; }
                input[type="number"] { width: 100%; padding: 10px; margin-bottom: 20px; border: 1px solid #ccc; border-radius: 4px; box-sizing: border-box; }
                button { width: 100%; padding: 10px; background-color: #007bff; color: white; border: none; border-radius: 4px; cursor: pointer; }
                button:hover { background-color: #0056b3; }
            </style>
        </head>
        <body>
            <div class="container">
                <h1>Калькулятор ИМТ</h1>
                <form action="/calculate-bmi" method="POST">
                    <label for="weight">Вес (кг):</label>
                    <input type="number" id="weight" name="weight" step="0.1" required min="0.1"> 

                    <label for="height">Рост (м):</label>
                    <input type="number" id="height" name="height" step="0.01" required min="0.1"> 

                    <button type="submit">Рассчитать ИМТ</button>
                </form>
            </div>
        </body>
        </html>
    `;
    res.send(formHtml);
});


// ===============================================
// 4. POST /calculate-bmi: Расчет ИМТ
// ===============================================
app.post('/calculate-bmi', (req, res) => {
    // Получение данных
    const weight = parseFloat(req.body.weight);
    const height = parseFloat(req.body.height);
    
    // Валидация: Проверка на положительные числа 
    if (isNaN(weight) || isNaN(height) || weight <= 0 || height <= 0) {
        return res.status(400).send(`
            <p style="color: red; text-align: center;">
                Ошибка ввода: Вес и рост должны быть положительными числами.
            </p>
            <p style="text-align: center;"><a href="/">Вернуться к форме</a></p>
        `);
    }

    // *******************************************************
    // ИСПОЛЬЗОВАНИЕ МОДУЛЯ: Вызываем функцию расчета
    // *******************************************************
    const bmi = calculateBmi(weight, height); 
    const roundedBmi = bmi.toFixed(2);
    
    // ИСПОЛЬЗОВАНИЕ МОДУЛЯ: Вызываем функцию определения категории
    const { category, color } = getBmiResult(bmi);

    // Возврат результата в HTML (с цветовым кодированием )
    const resultHtml = `
        <!DOCTYPE html>
        <html lang="ru">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Ваш ИМТ</title>
            <style>
                body { font-family: Arial, sans-serif; background-color: #f4f4f9; display: flex; justify-content: center; align-items: center; height: 100vh; margin: 0; }
                .result-box { background: white; padding: 30px; border-radius: 8px; box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2); width: 100%; max-width: 450px; text-align: center; }
                h1 { color: #333; margin-bottom: 20px; }
                .bmi-value { font-size: 3em; font-weight: bold; margin: 15px 0; color: ${color}; }
                .category-label { font-size: 1.5em; padding: 10px; border-radius: 4px; color: white; background-color: ${color}; display: inline-block; }
                .back-link { display: block; margin-top: 25px; text-decoration: none; color: #007bff; font-weight: bold; }
            </style>
        </head>
        <body>
            <div class="result-box">
                <h1>Ваш результат ИМТ</h1>
                <p>Ваш ИМТ:</p>
                <div class="bmi-value">${roundedBmi}</div>
                <p>Ваша категория:</p>
                <span class="category-label">${category}</span>
                <a href="/" class="back-link">← Рассчитать снова</a>
            </div>
        </body>
        </html>
    `;
    res.send(resultHtml);
});


// 5. Запуск сервера
app.listen(port, () => {
    console.log(`Сервер запущен на порту ${port}`);
    console.log(`Откройте http://localhost:${port}`);
});