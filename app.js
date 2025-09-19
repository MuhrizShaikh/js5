// assignment 5 
//  chap 23 
// 
// q11


// let userInput = prompt("enter some text: ") ;
// let words =  userInput.toLowerCase().split("  ") ;


// for     (let i = 0; i < words.length; i++ ) 
// {
//   let firstLetter = words[i][0].toUpperCase() ;   
//     let remainingLetters = words[i].slice(1) ;     
//      words[i] = firstLetter + remainingLetters  ;     
// }

//     let titleCaseInput = words.join(" ");

//   document.write("User input: " + userInput + "<br>");
// document.write("Title case: " + titleCaseInput);



// q12
// let num = 35.36 ;
// let numAsString = num.toString( ) ;
//  let result = numAsString.replace(".", " " ) ;
//  document.write(" number: " + num + "<br >  ")  ;
//   document.write(" result: " + result);



// q13
// let username = prompt("Enter your username:");
// let specialSymbols = ["@", ".", ",", "!"];
// let valid = true;
// for (let i = 0; i < username.length; i++) {
//   if (specialSymbols.includes(username[i])) {
//     alert("Please enter a valid username");
//     valid =  false;
//     break ;
//   }
// }
// if (valid) {
//   alert("Username is valid: " + username);
// // 




// q14
// let A  = [" cake " , " apple  pie ", " cookie ",  "chips", "patties"];
// let userInput = prompt(" welcome to ABC bakery, what do you want to order sir ").toLowerCase();
// let found = false ;

// for (let i = 0; i < A.length; i++)  {
//   if (userInput === A[i].toLowerCase())  {
//     alert(userInput + " is available at index " + i + " in our bakery ") ;
//     found = true ;
//     break ;
//   }

// }

// if (!found) 
// {
//   alert("We are sorry. " + userInput + " is not available in our bakery");
// }




// q15
// function validatePassword(password) {
//   if (password.length < 6) {
//     alert("Password must be at least 6 characters long.");
//     return false;
//   } {
//     if ();
//   }







// q16

// let university = "university of Karachi";
// let universityArray =  university.split('');
// for (let  i  =  0 ;  i <  universityArray.length; i++ )
//  {
//   document.write( universityArray[i] + "<br > ");
// }





// q17
// let userInput = prompt("Enter a word:") ;
//  let lastChar = userInput.charAt(userInput.length - 1) ;
//  document.write("User input: " + userInput + "<br>") ; 
// 
//     document.write("Last character of input: " + lastChar);








// q18
// let text = "The quick brown fox jumps over the lazy dog " ;

//     let lowerCaseText = text.toLowerCase( ) ;
//  let words = lowerCaseText.split(' ') ;
//   let count = 0 ;
//  for (let i = 0; i < words.length; i++ )
//   {
//   if (words[i] === "the")
// {
//     count++;
//   }
//  }
//  document.write("Text: " + text + "<br>");
//   document.write("there are " + count + " of word 'the' ") ;



                //   chap 26 to 30 

// q1

// let number = + prompt("enter a positive floating-point number:");
//  document.write ( "number: " + number + "<br>");
//   document.write (" round off value: " + Math.round(number) + "<br>");
//    document.write(" floor value: " + Math.floor(number) + "<br>");
//     document.write ("ceil value: " + Math.ceil(number) + "<br>");




// q2
// let number = +prompt(" enter a negative floating-point number:" ) ;
//  document.write (" number: " + number + "<br > ") ;
//   document.write (" round off value: " +  Math.round(number) + "<br>") ;
//    document.write (" floor value: " +  Math.floor(number) + "<br>") ;
//     document.write ( "ceil value: " +  Math.ceil(number) + "<br>") ;




// q3
// let number = +prompt("enter a number to find its absolute value: " ) ;
// let absoluteValue = Math.abs(number)  ;
// document.write("the absolute value of " + number + " is " + absoluteValue) ;




// q4


// let diceValue = Math.floor(Math.random() * 6) + 1;
//   document.write("random dice value: " + diceValue);





// q5

// let coinValue = Math.floor(Math.random()* 2)+1 ;
//  if (coinValue === 2)
//  {
//      document.write("random coin value: Heads") ;

// } else {

//       document.write("random coin value: Tails");
// }




// // q6
// let randomNumber = Math.floor(Math.random() * 100) + 1;
//   document.write("random number between 1 and 100: " + randomNumber)      ;




// q7
// let userInput = prompt(" enter your weight in kilograms: " ) ; 
//  let weight = parseFloat(userInput);
//   document.write("the weight of the user is " + weight + " kilograms");



// q8
// let secretNumber = Math.floor(Math.random() * 10) + 1;
//  let userGuess = +prompt("Enter a number between 1 and 10:");
//  if (userGuess ===  secretNumber) {
//       alert("bingo! correct answer.");
// }    else {
//        alert("try once again");
// }