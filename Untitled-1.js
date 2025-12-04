//Задача 1
const concatenateStrings = (str1, str2) => {

    let concatenated = str1 + str2;
    let result = concatenated.replace(/\s+/g, '');
    return result;
}


//Задача 2. 
const getStringLength = (str) => {
    return str.length;
}


//Задача 3
const getStringFromTemplate = (firstName, lastName) => {
    return `Hello, ${firstName} ${lastName}!`;
}


//Задача 4
const getChar = (str, index) => {
    return str[index - 1];
}

//Задача 5
const removeFirstOccurrences = (str, subStr) => {
    const index = str.indexOf(subStr);
    if (index === -1) {
        return str;
    }
    return str.slice(0, index) + str.slice(index + subStr.length);
}

// Задача 6
const getRectangleString = (width, height) => {
    let result = '';
    for (let i = 0; i < height; i++) {
        if (i === 0 || i === height - 1) {
            result += '*'.repeat(width) + '\n';
        } else {
            result += '*' + ' '.repeat(width - 2) + '*' + '\n';
        }
    }
    return result.trim();
}
console.log(getRectangleString(5, 4));