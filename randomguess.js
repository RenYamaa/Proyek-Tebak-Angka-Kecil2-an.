const readline = require('readline-sync');
let randomNumber = Math.floor(Math.random()*100);

let guess = 0;
let jumlahTebak = 0;

while (guess != randomNumber) {
    jumlahTebak += 1;
    guess = parseInt(readline.question("Guess the number: "));

    if (guess > 100 || guess < 1){
        console.log("You only can guess between 1 - 100!");
        continue;
    }

    if (jumlahTebak >= 10){
        console.log("Yahaha Gagal!!! Jawabannya adalah: " + randomNumber);
        break;
    }

    if (guess == randomNumber) {
        console.log('Jawaban anda benar. Jawaban: ' + randomNumber + ' \nJumlah Percobaan: ' + jumlahTebak);
    } else if (guess < randomNumber) {
        console.log('Jawaban anda kurang dari random generated number.'); 
    } else if (guess > randomNumber) {
        console.log('Jawaban anda lebih dari random generated number.');  
    } 
}