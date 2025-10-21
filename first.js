// !!! Java - script concepts !!!.

console.log("Hello World!")
console.log(2 + 2)
//variable declaration in js
let num = 2 + 2
console.log(num)
console.log(num + 2)

let username = "Sai"
console.log(username)
//edge case to check the usage of ' or "" quote usage in the string declaration.
let user = "Sai's account"
console.log(user)

let user1 ="Sai"
console.log(user1)

//snake casing rule
let user_name = "Chandra"
//camel case rule
let userName = "SaiChandraYadav"

num = 9 //not decalared again because decalred already at top, If you try to do it will give an error identifier num
console.log(num)

let radius = 5
const pi = 3.14
let area

radius = 6 //can be changed
/*pi = 3.22 //It cannot be change for such things we introduce anthore keyword */

area = pi * radius * radius


console.log(area)

let data = 8     //number
let user2 = "Sai"  //string


console.log(typeof data);
console.log(typeof user2);

console.log(Number.MAX_VALUE)

let num2 = 123456789012342134567889064321
console.log(num2)

let num3 = 123456789012342134567889064321n
console.log(num3)
//console.log(num3 + 1) /*edge case*/
console.log(num3 + 1n)
let firstName = "Pullari"
let user_name1 = "Sai Chandra"
let newString = firstName + " " + user_name1
console.log(newString)
//Intially we can define with ' quotes but alternatxively we can use the escape character
let fullName = "Pullari sai \"chandra\"" // similarly /n for new line /t for tab space and \v for vertical view and \b to remove the extra characters in the string primitive data type.
console.log(fullName)

let bool = 5 > 6
console.log(bool)
console.log(typeof bool)

let user3 = null
console.log(user3)
console.log(typeof user3)

let user4
console.log(user4)
console.log(typeof user4)

//edge case or miscilleaneous concept

let num4 = 5
console.log(num4/ "Sai")
console.log(typeof num4)

let num5 = String(6)
console.log(num5 , typeof num5)

//Type conversions and coversion
let x
console.log(x, typeof x)
x = 8
console.log(x, typeof x)
x = x + ""
console.log(x, typeof x)
x = x - 2
console.log(x, typeof x)
x = !x //initially x was true here by this we can conclude
console.log(x, typeof x)
console.log(Boolean(7)) //true for all other numbers data type
console.log(Boolean(0)) //false the output
console.log(Boolean(null)) // For null datatype also it will return false
console.log(Boolean(undefined))//For undefined too its false
console.log(Boolean("SaiChandra"))//For string data type

//parseInt
let y = Number("123 SAI")
console.log(y) //Normal type conversion

//usage of parseInt in such cases
let z = parseInt("123 SAI")
console.log(z)

//Arthemetic operators
let a = 4
let b = 2
let result = a + b //All sub, mul div and rem(%) we can perform
console.log(result)
//exception case
let c = true
let d = true //truthy and falsy concersive check has checked here
let results = c + d
console.log(results)

//shorthand operators
let e = 4
//sum = e + 2
e += 2 // when we nt to ad 1 value then you can increment e++, In similar way for substract -=, e--
console.log(e)

++e //pre - increment
e++ //post - increment
console.log(e)

let numb = 4

z = numb++ //First fetch the value and then assign the value. First assignment the increment as its post increment.
k = ++numb //First increment then assign as its pre increement similar applicable in java, c, python languages. As far i come across.
console.log(z, numb)
console.log(k, numb)
//To find cube of a number
s = Math.pow(4,3) // In ES6 we made this simplified using the " * * " to find the cube of the number the same i have encounterd while i was learning for python as well.
console.log(s)

//Relational Operators

console.log(5 > 6)

let data1 = 6<= 6
console.log(data)

//For string the comparision goes on ASCII standard 
//For assigning we use "=" operator and for comparing we use "==" operator, But add on in javascript always we have to use " ===" for comparision.
let oneVar = "3"
let secVar = 3
comaprision = oneVar == secVar
console.log(comaprision)

//Using "===" operator 
tripleOper = oneVar === secVar
console.log(tripleOper)

/* Note: When we use == it only checks the value of the assigned variable not the type of the variable.
But, When we use === it checks the value as well as the type of the variable thats the added advantage to avoid the bugs and errors.*/

//Logical Operators

// && || ! 

//Conditional Statements: To take some decesions //semicolon is optional but now we will have them
// if else
    let number = 6;
    let number1 = 4;
    

    let resultant = number > number1;
    
    if (resultant) 
        console.log("number is greater");

    console.log("Bye.....");
//Usage of if-else
    let number3 = 3;
    let number4 = 4;
     
    let resultant1 = number3 > number4; // we can also evaluate this condition inside the if block.

    if(resultant1) 
        console.log("Its true")
    else
        console.log("Its false case")

    //In java script if we have multiple statements declared and then we have to use the curly brackets otherwise in js they are optional.
    /*TO DO*/
    //Usage of else if

    let number5 = 6;
    let number6 = 4;
    let number7 = 7;
    

    //let resultantValue = number > number1;
    
    if (number5 > number6 && number5 > number7) {
        console.log("number5 is greater");
    }
    else if(number6 > number5 && number6 > number7) {
        console.log("number6 is greater");
    }
    else {
        console.log("number7 is greater");
    }

    //Use of terinary "?:" operator that is simply like to implement the logic of if - else with out using the if-else statements.
    let sampleNum = 7
    let result2
    result2 = sampleNum % 2 ==0 ? "Even" : "Odd" //Use of terinary operator.
    console.log(result2) 

    //Switch statement
    //let day = "Monday" //This is uncommented and can be tested back.
    let day = "Holiday" //What if the day which is not present in the case then default statement should get excuted.

    switch(day) {
        case "Monday":
            console.log("7am")
            break; //Jump out of the block.
        case "Tuesday":
            console.log("8am")
            break;
        case "Wednesday":
            console.log("9am")
            break;
        default:
            console.log("Default statement use")                 
    }

    //Template Literal

    let first = 2
    let second = 3
    let newOne = first + second
    console.log(`The result of ${first} and ${second} is ${newOne}`)

    //Loops
    //While loop : In this loop condition gets checked first.
    let i = 1; // If i = 6 then it will get out of the block with out excuting single time. 

    while(i<=5) {
        console.log("Print HI 5 times")
        i++
    }
    console.log(i) // Here how the o/p goes if the value beyond the condition.

    //Do While loop : Later we will check the condition.

    let j = 10;

    do {
        console.log("Hi", j)
        j++;
    } while(j<=5) {
        //console.log("excute") // Need some details still for some case.
    }

    //For loop usage
    
    for(let k = 1;k<=5;k++) {
        console.log("Hello", k)
    }

  /*  //Infinite loop
    let v = 1;
    for(;;){
        console.log("hi", v)
        v++;
    } */

   //TO DO nested loop example
   //For loop is used when we know the starting point and ending point.
   //While loop in used when we dont know the starting and ending point but what actually we know is the condition for example.

   let A = 567823;
   while (A >0) {
    console.log(A % 10);
    A = parseInt(A / 10);
   }

   /* TO DO to print the reverse of the numbers */

   //Objects ---> One catagory of data type in js and other is primitive.
   //Object literal

   //let alien = {} // first object no data like properties. Here we can validate by this declaration its not primitive (i.e ) we are xnot declaring anything here.
   //console.log(alien, typeof alien)

   //Assignining properties
  let alien = {
    userName : 'Sai',
    tech: 'JS',
    'work exp' : 4, 
    //  work_expe: 5 // This way also we can declare.
  }
  console.log(alien)
  console.log(alien.userName) // We can use "[' ']"  based on req
  console.log(['work exp']) // If any user wants to call something property inside the object then we can use the "[' ']" 
//Complex objects

let man = {
      nameOfPerson : 'Chandra',
      age: 25,
      laptop : {     //Object decalred as property inside the object.
        processor: 'i3',
        ram: 4,
        brand: 'Asus',
      }
}
console.log(man)
console.log(man.laptop)
console.log(man.laptop.brand)
console.log(man.laptop.brand.length)
console.log(man.laptop.brand1?.length) //Initially we used to check with if using comparision operator '==='
//Deleting a property

delete man.laptop
console.log(man)

//printing the object values:

//Usage of for - in loop

for (let key in man) {
    console.log(key, man)
}
// To do for inner object using for in loop

//Functions in javascript.

function greet() { //Defining a func
    console.log("Hello world!")
}

greet(); //Calling a func

//Using the return statement.

function greetings() {
    return " Hey hi all good!"
}

let str = greetings();
console.log(str);

//Passing the values to the func

function parameters(user6){//----> Accept the value as we are passing.
    return `Hi ${user6} ` //Usage of template literal.
}
let user6 = 'Chandra';
let str1 = parameters(user6) //Passing the parameter value
console.log(str1)
//Note: In java script js treats function as objects.
//Function Expression

let add = function(num1, num2) { //Evaluate and add ---> Anonymous function now the variable add acts as a function.
    return num1 + num2
}

let resultValue = add(2, 3); //add acts as a function. ---> To do we can add other variable to existing varaible /func that also acts as func.
console.log(resultValue);

//Hoisting ----> To Do

//Arrow function

let greeting = () => {     // => Arrow function is the simple replacement of anonymous function and this arrow function will understand by the js.
    console.log("Hi");      
    return 1;
}

console.log(greeting());

//Passing parameters to the arrow function. 
// let arrow = (text) => {
//     console.log("Sai", + text);
// }
// console.log(arrow(text));

//Function + Objects adding Note: Methods() are the behavioural things which decides the behaviour of a method.

let laptop = {
    cpu: "i3",
    ram: 4,
    model: "Asus",

    new1: function(){
        console.log("function inside object: Method");
    }
}

laptop.new1();

//This keyword.

//what is this and why its is called this keyword.

//Note: In the above example if we have multiple objects and we have to call the properties of that objects to get the exacxt value we define that with using the "this" keyword
//TO DO this with some practical example later.

//now, we will see why only this keyword why not we use other word.
//Different ways of creating objects. ----> constructor function.
function Aliens(name, tech) { /* constructor function */
  this.name = name;
  this.tech = tech;
  //return this; //Optional

  this.work = function(){
    console.log("Working  on js constructor options"); //doubt TO DO. why its not printing.
  }
}
let alin1 = new Aliens('sai', 'js');  //Usage of new keyword using constructor function.
let alin2 = new Aliens("chandra", "java")
console.log(alin1);
console.log(alin2);

//Arrays
let values = new Array();
//other way of creating array
let array = [];

array.push(5);
array.push(8);
//array.pop(8);
console.log(array[1]);

let names = ['sai', 'chandra', 'alice'];
names[3] = 'Raghu';
console.log(names);

let data2 = ['Sai', 6, {name:'chandra',}, function(){ console.log("Helloworld");}];
console.log(data2);
 data2[3](); //Calling particular things in the data array.

 
 let data3 = [5,7,8,9];
 console.log(data3.push(2)); //adds to last and pop removes last in the array.
 console.log(data3);
 console.log(data3.shift());
 console.log(data3);
 console.log(data3.unshift())
 console.log(data3);
 console.log(data3.slice());
 console.log(data3);
 console.log(data3.splice(2,1))
 console.log(data3);

 //For of loop

 let numbers = [];
 numbers[0]= 5;
 numbers[99] = 99;  
 for(let n of numbers){
 console.log(n);
 }

 //For in usage here
 for (let key in numbers){
    console.log(key);
 } 

 //Destructuring arrays.
 let num6 = [5,7,2,4]
 console.log(num6);
 let [p, q, r, t] = num6; //Destructuring of array.
 console.log(p); //swapping two values can be done by this array destructure.
// "..." is used in destructuring of arrays while dealing with strings in array to do.

//Array Methods

//For each method.

let num7 = [42,51,47,68,92,34];
 num7.forEach((n,i,num7) => {
    console.log(n*2);

 });
console.log(num7);

//filter method in array.
let num8 = [42,34,67,89,60,21,80];
num8.filter( n => n % 2 === 0)
    .map(n => n*2)
    .forEach(n => {
        console.log(n)
    });

 //Use of reduce method along with map   
let num9 = [42,34,67,89,60,21,80];
let reduce = num8.filter( n => n % 2 === 0)
    .map(n => n*2)
    .reduce((a, b) => (a + b));
    console.log(reduce);

    //set --->it is ordered in js but not in other languages.
    let num10 = new Set('books');
    console.log(num10);

    //Map ---> key value pair
    let map = new Map();

    map.set(1, 'sai')
    map.set('chandra', 3)
    map.set(4,5)
    console.log(map);
    console.log(map.keys())
    console.log(map.has('chandra'))
    console.log(map.has('sai'))

    for(let [k, v] of map)
{
    console.log(k, ":", v)
}

map.forEach((v,k)=> {
    console.log(k, " : ", v);

});

//Recursion in js ----> stack concept is involved here. used in json and factorial.
//let va = 1;
function show(){
    console.log("hello")
   // va++;
   // show() // calling the function itself.
}
show()

//factorial in js using recursion.

function fact(n) {
    if (n ===0) {
      return 1
    }
    else {
    return n* fact(n - 1);
    }
}
 let num11 = 5;
let factorial = fact(num11);
console.log(factorial);


//async explaination

async function greetUser() {     // When you declare a function with async, it automatically returns a Promise.Even though you return a string "Hello, Sai Chandra 👋", JavaScript wraps it in a Promise: Promise.resolve("Hello, Sai Chandra 👋")
  return "Hello, Sai Chandra 👋";
}

greetUser().then(message => console.log(message));


//await explaination  //await can only be used inside an async function.It pauses the execution of the function until the Promise is resolved (or rejected), and then returns the result.It makes your asynchronous code look like synchronous code.
function fetchData() {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve("✅ Data fetched successfully!");
    }, 2000);
  });
}

async function getData() {
  console.log("Fetching data...");

  const result = await fetchData(); // waits here until the promise resolves
  console.log(result);

  console.log("Task completed!");
}

getData();


// Function to fetch data from an API
async function fetchUserData() {
  try {
    console.log("⏳ Fetching user data...");

    // await pauses execution until the Promise returned by fetch() resolves
    const response = await fetch('https://jsonplaceholder.typicode.com/users/1');

    // Once resolved, we convert the response to JSON (also returns a Promise)
    const user = await response.json();

    // Display fetched data
    console.log("✅ User data fetched successfully!");
    console.log(`👤 Name: ${user.name}`);
    console.log(`📧 Email: ${user.email}`);
  } 
  catch (error) {
    // If any error occurs (like network failure), it will be caught here
    console.error("❌ Something went wrong:", error);
  }
}

// Calling the function
fetchUserData();

//Multiple user case:
async function fetchUsersSequentially() {
  try {
    console.log("⏳ Fetching first user...");
    const response1 = await fetch('https://jsonplaceholder.typicode.com/users/1');
    const user1 = await response1.json();
    console.log(`👤 User 1: ${user1.name}`);

    console.log("⏳ Fetching second user...");
    const response2 = await fetch('https://jsonplaceholder.typicode.com/users/2');
    const user2 = await response2.json();
    console.log(`👤 User 2: ${user2.name}`);

    console.log("✅ Both users fetched successfully!");
  } catch (error) {
    console.error("❌ Error fetching users:", error);
  }
}

fetchUsersSequentially();

//Using promis.all() with out any waiting to finish one api call then only excute other to over come this situation.
async function fetchUsersInParallel() {
  try {
    console.log("⏳ Fetching multiple users in parallel...");

    // Start both fetches simultaneously
    const [response1, response2] = await Promise.all([
      fetch('https://jsonplaceholder.typicode.com/users/1'),
      fetch('https://jsonplaceholder.typicode.com/users/2')
    ]);

    // Convert both responses to JSON
    const [user1, user2] = await Promise.all([
      response1.json(),
      response2.json()
    ]);

    // Display both users
    console.log("✅ Both users fetched successfully!");
    console.log(`👤 User 1: ${user1.name}`);
    console.log(`👤 User 2: ${user2.name}`);
  } catch (error) {
    console.error("❌ Error fetching users:", error);
  }
}

fetchUsersInParallel();

//We can fetch entire lists and loop with await efficiently like this:

async function fetchAllUsers() {
  const response = await fetch('https://jsonplaceholder.typicode.com/users');
  const users = await response.json();

  users.forEach(user => {
    console.log(`👤 ${user.name} (${user.email})`);
  });
}

fetchAllUsers();
//Hoisting TO DO