// let a = 2;
// let b = 7;
        
// console.log(a+b);
// console.log(a-b);
// console.log(a*b);
// console.log(a/b); 


// let name = "Noor";
// let subject = "Java Script";

// console.log("Student Name:",name);
// console.log("Subject:",subject)


// let marks = 85;
// let percentage = 85.5;

// console.log("Marks:",marks);
// console.log("Percentage:",percentage);


// let isPassed = true;
// console.log("Is Student Passes?",isPassed);

// let result;
// console.log("Result:",result);


// let attendence = null;
// console.log("Attendence:",attendence);


// let student = {
//     name:"Aashna",
//     rollNo: 1098,
//     course:"B.Tech",
//     isPresent:true
// };
// console.log(student);
// console.log("Student Name:",student.name);




// let subjects = ["Maths","Physics","JavaScript"];
// console.log(subjects);
// console.log("First Subject:",subjects[0]);

// let id = Symbol("studentID");
// console.log(id);

// let bigNumber =123456789012345678901234567890n;
// console.log(bigNumber);

// let value = 10;
// console.log(typeof value);




// // let a=20;
// // console.log(a)


// SubmitEvent(10,20);

// function sum(x,y)
// {
//     console.log(x+y)
// }



// const gfg = () => {
//     console.log("Hi");
// }

// gfg();

// const square = x => x*x;
// console.log(square(4));


// const gfg = (x,y,z) =>{
//     console.log(x+y+z)
// }

// gfg(10,20,30);



// function foo(){
//     let b=1;
//     function inner(){
//         return b;
//     }
//     return inner;
// }
// let get_func_inner = foo();

// console.log(get_func_inner())
// console.log(get_func_inner())
// console.log(get_func_inner())




// const student = {
//     name:"Bhumi",
//     display:function(){
//         console.log(this.name);
//     }
// };


// const showName = student.display.blind(student);
// showName();




// function greet(){
//     console.log("Hello");
// }
// const greetExp = function() {
//     console.log("Hello from expression");
// };

// greet();
// greetExp();





// function greet(name){
//     console.log("Hello",name);
// }
// greet("computer science");
// greet(); 




// function student(details){
//     console.log("name:",details.name);
//     console.log("roll:",details.roll);
//     console.log("course:",details.course);

// }
// student({
//     name:"Daksh",
//     roll:101,
//     course:"B.tech"
// });




// function greet(name,msg="good morning")
// {
//     console.log(msg+" "+name);
// }
// greet("hunar");
// greet("hunar","welcome");



// function add(){
//     let sum =0;
//     for(let i=0; i<arguments.length;i++){
//         sum +=arguments[i];
//     }
//     return sum;
// }
// console.log(add(10,20,30));



// function add(...numbers){
//     let sum=0;
//     for(let n of numbers){
//         sum+=n;
//     }
//     return sum;
// }
// console.log(add(5,10,15,20));




// function update(val){
//     val=50
// }
// let x=10;
// update(x);
// console.log(x);




// function updateArray(arr){
//     arr.push(4);
// }
// let nums =[1,2,3];
// updateArray(nums);
// console.log(nums);




// function factorial(n){
//     if(n===1){
//         return 1;
//     }
//     return n*factorial(n-1);
// }
// console.log(factorial(7));




// function fib(n){
//     if(n<=1)return n;
//     return fib(n-1)+fib(n-2);
// }



// function greet(name,callback){
//     console.log("hello "+name);
//     callback();
// }
// function sayBye(){
//     console.log("goodbye!");
// }
// greet("palak",sayBye);



// function outer(){
//     let count=0;
//     function inner(){
//         count++;
//         console.log(count);
//     }
//     return inner;
// }
// let counter= outer();
// counter();
// counter();
// counter();



// function counter(){
//     let count=0;
//     return{
//         increment:function(){
//             count++;
//             console.log(count);},
//         decrement:function(){
//             count--;
//             console.log(count);
//         }};
//     }
//     let c=counter();
//     c.increment();
//     c.increment();
//     c.decrement();
//     console.log(c.count);



// function greetFactory(greeting){
//     return function(name){
//         console.log(greeting+","+name);
//     };
// }
// let sayHello = greetFactory("Hello");
// let sayHi = greetFactory("Hi");
// sayHello("Angad");
// sayHi("Aryan");



// function createMultiplier(multiplier){
//     return function(number){
//         return number*multiplier;
//     };
// }
// let double=createMultiplier(2);
// let triple=createMultiplier(3);
// console.log(double(5));
// console.log(triple(5));



// let numbers =[1,2,3,4,5];
// let squares=numbers.map(num=>num*num);
// console.log(squares);



// let names=["Aashna","Shyna",'Hunar'];
// let uppernames=names.map(name=>name.toUpperCase());
// console.log(uppernames)



// let numbers =[1,2,3,4,5,6];
// let evenNumbers = numbers.filter(num=>num%2===0);
// console.log(evenNumbers);



// let marks =[35,80,60,25,90];
// let passed = marks.filter(marks=>marks>=40);
// console.log(passed);



// let students =[
//     {name:"Nitya",marks:85},
//     {name:"Vedant",marks:35},
//     {name:"Shyna",marks:75}
// ];
// let topStudents = students.filter(student=>student.marks>70);
// console.log(topStudents);



// setTimeout(function(){
//     console.log("Hello after 3 seconds");
// },3000);

// setTimeout(()=>{
//     console.log("Welcome Prianka!");
// },2000);



// let timer = setTimeout(()=>{
//     console.log("This will not run");
// },5000);
// clearTimeout(timer);



// let numbers = [1,2,3,4];
// let sum = numbers.reduce(function(total,num){
//     return total + num;
// },0);
// console.log(sum);


// let numbers=[2,3,4];
// let product = numbers.reduce(function(total,num){ return total*num;},1);
// console.log(product);



// let numbers =[10,5,25,8];
// let max = numbers.reduce(function(a,b){
//     return a>b?a:b;
// });
// console.log(max);



// let fruits =["apple","banana","orange","banana"];
// let count = fruits.reduce(function(acc,fruit){
//     acc[fruit]=(acc[fruit]||0)+1;
//     return acc;
// },{});
// console.log(count);




// let numbers =[1,2,3,4];
// let sum = numbers.reduce(function(total,num){
//     return total + num;
// },0);
// console.log(sum);



// let num = [2, 3, 4];

// let product = num.reduce(function(total, n) {
//     return total * n;
// }, 1);
// console.log(product);




// let numbers=[10,5,25,8];
// let max=numbers.reduce(function(a,b){
//     return a>b?a:b;
// });
// console.log(max);



// let fruits=["apple","banana","apple","orange","banana"];
// let count=fruits.reduce(function(acc,fruit){
//     acc[fruit]=(acc[fruit]||0)+1;
//     return acc;
// },{});
// console.log(count);




// let numbers = [10,20,30];
// numbers.forEach(function(num){
//     console.log(num);
// });




// let fruits =['apple','banana','orange'];
// fruits.forEach(function(fruit,index){
//     console.log(index+":"+fruit);
// });



// let numbers =[10,15,25,5];
// let result = numbers.some(function(num){
//     return num >20;
// });
// console.log(result);




// let numbers = [10,20,30];
// let result=numbers.some(num=>num>50);
// console.log(result);




// let numbers =[10,20,30,40];
// let result = numbers.every(num=>num>0);
// console.log(result);



// let numbers = [10,-5,30];
// let result = numbers.every(num=>num>0);
// console.log(result);



// let students = [
//     {name:"Naman",marks: 80},
//     {name:"Riya",marks: 70},
//     {name:"Rahul",marks: 90}
// ];
// let allPassed = students.every(student=>student.marks>=40);
// console.log(allPassed);



// let numbers = [1,3,5,8,10];
// let result =numbers.find(num=>num%2===0);
// console.log(result);



// let numbers =[1,3,5];
// let result = numbers.find(num=>num%2===0);
// console.log(result);



// let numbers =[1,3,5,8,10];
// let index=numbers.findIndex(num=>num%2===0);
// console.log(index);



// let numbers=[1,3,5];
// let index = numbers.findIndex(num=>num%2===0);
// console.log(index);



// let student ={
//     name:"Hunar",
//     age:19
// };
// console.log(student["name"]);
// let key ="age";
// console.log(student[key]);

// let person ={ 
//     "full name":"Hunar Chhabra"
// };
// console.log(person["full name"]);
// student["marks"]=90;
// student["age"]=20;
// console.log(student.marks);
// console.log(student.age);
// console.log(student["marks"]);
// console.log(student["age"]);




// let student ={};
// let prop ="age";
// student[prop]=22;
// console.log(student);


// let keyName ="marks";
// let student ={
//     name:"Aman",
//     [keyName]:90
// };
// console.log(student);



// let students =[
//     {name:"Himanshu",marks:60},
//     {name:"Shreya",marks:80},
//     {name:"Nitya",marks:90}
// ];
// console.log(students[0].name);
// students[1].marks=85;
// students[2].grade="A";
// delete students[0].marks;
// console.log(students);




// let numbers = [10,20,30];
// let [a,b,c] =numbers;
// console.log(a);
// console.log(b);
// console.log(c);




// let [x,,z]=[1,2,3];
// console.log(x);
// console.log(z);


// let numbers =[10,20,30];
// let{[0]:x,[1]:y} =numbers;
// console.log(x);
// console.log(y);



// const numbers =[10,20,30,40,50,60,70];
// const [a,b,...rest]=numbers
// console.log(a);
// console.log(b);
// console.log(rest);




// let firstName ="Alan";
// let lastName ="Turing";
// [firstName,lastName]=[lastName,firstName];
// console.log(firstName);
// console.log(lastName);




// function getValues(){
//     return [1,2,3];
// }
// let[a,b,c]=getValues();
// console.log(a,b,c);




