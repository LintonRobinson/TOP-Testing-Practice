function capitalize(stringInput) {
  let firstCharacterOfString = stringInput.slice(0, 1);
  const stringWithoutFirstCharacter = stringInput.slice(1, stringInput.length);
  firstCharacterOfString = firstCharacterOfString.toUpperCase();
  return firstCharacterOfString + stringWithoutFirstCharacter;
}

function reverseString(stringInput) {
  return stringInput.split("").reverse().join("");
}

const calculator = {
  addition(numOne, numTwo) {
    return numOne + numTwo;
  },
  subtraction(numOne, numTwo) {
    return numOne - numTwo;
  },
  multiplication(numOne, numTwo) {
    return numOne * numTwo;
  },
  division(numOne, numTwo) {
    return numOne / numTwo;
  },
};

function caesarCipher(stringInput, shiftFactor) {
  const alphabetArray = "abcdefghijklmnopqrstuvwxyz".split("");
  const inputArray = stringInput.split("");
  const encryptedInputArray = [];

  if (shiftFactor >= 26) shiftFactor = shiftFactor % 26;
  //
  inputArray.forEach((inputCharacter) => {
    let alphabeticCharacterFound = false;
    alphabetArray.forEach((alphabetCharacter, index) => {
      if (inputCharacter === inputCharacter.toLowerCase()) {
        if (alphabetCharacter === inputCharacter) {
          alphabeticCharacterFound = true;
          index + shiftFactor < 25
            ? encryptedInputArray.push(alphabetArray[index + shiftFactor])
            : encryptedInputArray.push(
                alphabetArray[(index + shiftFactor) % 26],
              );
        }
      } else if (inputCharacter === inputCharacter.toUpperCase()) {
        alphabeticCharacterFound = true;
        alphabetCharacter = alphabetCharacter.toUpperCase();
        if (alphabetCharacter === inputCharacter) {
          index + shiftFactor < 25
            ? encryptedInputArray.push(
                alphabetArray[index + shiftFactor].toUpperCase(),
              )
            : encryptedInputArray.push(
                alphabetArray[(index + shiftFactor) % 26].toUpperCase(),
              );
        }
      }
      if (index === 25 && !alphabeticCharacterFound)
        encryptedInputArray.push(inputCharacter);
    });
  });
  return encryptedInputArray.join("");
}

function analyzeArray(arrayOfNumbers) {
  const analyzedArray = {
    average:
      arrayOfNumbers.reduce(
        (accumulator, currentValue) => accumulator + currentValue,
        0,
      ) / arrayOfNumbers.length,
    min: Math.min(...arrayOfNumbers),
    max: Math.max(...arrayOfNumbers),
    length: arrayOfNumbers.length,
  };
  return analyzedArray;
}

caesarCipher("abc", 5);

export { capitalize, reverseString, calculator, caesarCipher, analyzeArray };
