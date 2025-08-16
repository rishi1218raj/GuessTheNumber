const min= document.querySelector('#min');
const max= document.querySelector('#max');
const guess= document.querySelector('#guess');
const verify= document.querySelector('#verify');
const reset= document.querySelector('#reset');
const result= document.querySelector('#result');
let ll,ul,randomNumber;
console.log(min, max, guess, verify, reset);
min.addEventListener('input', () => {
    ll= parseInt(min.value);
});

max.addEventListener('input', ()=>{
    ul= parseInt(max.value);
    randomNumber = Math.floor(Math.random() * (ul - ll + 1)) + ll;
    console.log(randomNumber);
});

verify.addEventListener('click', () => {
    let guessedNumber = parseInt(guess.value);
    if (isNaN(guessedNumber) || guessedNumber < ll || guessedNumber > ul) {
        alert(`Please enter a valid number between ${ll} and ${ul}.`);
        return;
    }
    if (guessedNumber === randomNumber) {
        alert('Congratulations! You guessed the correct number!');
        result.textContent = `You guessed the number ${randomNumber} correctly!`;
    }
    else {
        if (guessedNumber < randomNumber) {
            alert(`Your guess is too low!`);
        }
        else {
            alert(`Your guess is too high!`);
        }
    }
});

reset.addEventListener('click', () => {
    min.value = '';
    max.value = '';
    guess.value = '';
    ll = ul = undefined;
    alert('Game has been reset. Please set the range again.');
    result.textContent = 'Result displays here :)';
});