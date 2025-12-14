
function getBmiResult(bmi) {
    let category, color;

    if (bmi < 18.5) { 
        category = 'Недостаточный вес';
        color = '#ffc107'; 
    } else if (bmi < 24.9) { 
        category = 'Нормальный вес';
        color = '#28a745'; 
    } else if (bmi < 29.9) { 
        category = 'Избыточный вес';
        color = '#ff9800'; 
    } else { 
        category = 'Ожирение';
        color = '#dc3545'; 
    }
    return { category, color };
}

function calculateBmi(weight, height) {
    return weight / (height * height);
}

module.exports = {
    getBmiResult,
    calculateBmi
};
