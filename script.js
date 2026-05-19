let choice = prompt("Welcome, Select which process you want to run \n 1. Sum of N numbers \n 2. Table of a number \n 3. Check if a number is prime or not \n 4. Print its factors \n 5. Find sum of digits \n 6. Check for a Armstrong number \n 7. Exit \n ");



if (choice == 1) {
    let n = parseInt(prompt("Enter a number: "));
    let sum = 0;

    for (let i = 1; i <= n; i++) {
        sum += i;
    }
    console.log("The sum of first " + n + " numbers is: " + sum);
}

else if (choice == 2) {
    var num = parseInt(prompt("Enter a number: "));
    console.log("Table of " + num + ":");
    for (let i = 1; i <= 10; i++) {
        console.log(num + " x " + i + " = " + (num * i));
    }
}

else if (choice == 3) {
    var num = parseInt(prompt("Enter a number: "));
    let isPrime = true;

    if (num <= 1) {
        isPrime = false;
    } else {
        for (let i = 2; i <= Math.sqrt(num); i++) {
            if (num % i === 0) {
                isPrime = false;
                break;
            }
        }
    }

    if (isPrime) {
        console.log(num + " is a prime number.");
    } else {
        console.log(num + " is not a prime number.");
    }
}


else if (choice == 4) {
    var num = parseInt(prompt("Enter a number: "));
    console.log("Factors of " + num + ":");
    for (let i = 1; i <= num; i++) {
        if (num % i === 0) {
            console.log(i);
        }
    }
}

else if (choice == 5) {
    var num = parseInt(prompt("Enter a number:"));
    let sumOfDigits = 0;

    while (num > 0) {
        sumOfDigits += num % 10;
        num = Math.floor(num / 10);
    }
    console.log("Sum of digits of the number is: " + sumOfDigits);
}

else if (choice == 6) {
    var num = parseInt(prompt("Enter a number: "));
    let sumOfCubes = 0;
    let temp = num;

    while (temp > 0) {
        let digit = temp % 10;
        sumOfCubes += digit * digit * digit;
        temp = Math.floor(temp / 10);
    }

    if (sumOfCubes === num) {
        console.log(num + " is an Armstrong number.");
    } else {
        console.log(num + " is not an Armstrong number.");
    }
}

else if (choice == 7) {
    console.log("Exiting the program. Goodbye!");
}

else {    console.log("Invalid choice. Please refresh the page and select a valid option.");
}