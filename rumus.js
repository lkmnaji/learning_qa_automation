function calculator(num1, num2, operator) {
    let result;

    switch (operator) {
        case '+':
            result = num1 + num2;
            break;
        case '-':
            result = num1 - num2;
            break;
        case '*':
            result = num1 * num2;
            break;
        case '/':
            if (num2 === 0) {
                return "Error: Tidak bisa membagi dengan angka nol!";
            }
            result = num1 / num2;
            break;
        default:
            return "Operator tidak sesuai! hanya bisa +, -, *, atau /";
    }

    return result;
}

module.exports = { calculator };