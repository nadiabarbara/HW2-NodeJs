// code written by Razi & Nadia

// פונקציה לבדיקת האם מספר ראשוני
function isPrime(number) {
    for (let i = 2; i <number; i++) {
        if (number % i === 0) 
            return false;
    }
    return true;
}
// Find and print prime numbers less than 237
const limit = 237;
for (let i = 0; i < limit; i++) {
    if (isPrime(i)) {
        console.log(i);
    }
}