// utils/bmiCalculator.js

// Функция для определения категории ИМТ и цвета для UI
function getBmiResult(bmi) {
    let category, color;
    
    // Используем критерии из задания 
    if (bmi < 18.5) { // Недостаточный вес 
        category = 'Недостаточный вес';
        color = '#ffc107'; // Желтый/Янтарный
    } else if (bmi < 24.9) { // Нормальный вес 
        category = 'Нормальный вес';
        color = '#28a745'; // Зеленый
    } else if (bmi < 29.9) { // Избыточный вес 
        category = 'Избыточный вес';
        color = '#ff9800'; // Оранжевый
    } else { // Ожирение 
        category = 'Ожирение';
        color = '#dc3545'; // Красный
    }
    return { category, color };
}

// Функция для расчета ИМТ
function calculateBmi(weight, height) {
    // Формула: BMI = weight (kg) / height² (m) 
    return weight / (height * height);
}


// Экспортируем функции, чтобы server.js мог их использовать
module.exports = {
    getBmiResult,
    calculateBmi
};