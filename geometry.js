const r = require("raylib");

const calculatePercentage = (total, amount) => (amount / total) * 100;

const createPortion = (name, total, amount) => {
    return {
        name: name,
        total: total,
        amount: amount,
        percentage: calculatePercentage(total, amount),
        startAngle: 0,
    };
};

const drawPortion = (startAngle, endAngle, color) => {
    r.DrawCircleSector(
        { x: 300, y: 200 },
        120,
        startAngle,
        endAngle,
        20,
        color,
    );
};

const drawText = (expense, x, y, color) => {
    r.DrawText(`${expense.name} : ${expense.percentage}%`, x, y, 18, color);
};

const moveAngle = (expense) => {
    if (expense.startAngle <= expense.percentage * 3.6) {
        expense.startAngle += 1;
    }
};

module.exports = {
    createPortion,
    drawPortion,
    moveAngle,
    drawText,
};
