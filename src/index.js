function capitalize(stringInput) {
  let firstCharacterOfString = stringInput.slice(0, 1);
  const stringWithoutFirstCharacter = stringInput.slice(1, stringInput.length);
  firstCharacterOfString = firstCharacterOfString.toUpperCase();
  return firstCharacterOfString + stringWithoutFirstCharacter;
}

function reverseString(stringInput) {
  return stringInput.split("").reverse().join("");
}

export { capitalize, reverseString };
