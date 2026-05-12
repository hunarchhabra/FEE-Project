// let person ={name:"Alice",age:25,city:"London"};
// let {name,age}=person;
// console.log(name);
// console.log(age);


// let student ={
//     name:"Janit",
//     marks:90
// };

// let {name:studentName,marks:score}=
// student;
// console.log(studentName);
// console.log(score);




// let student ={
//     name:"Akshay"
// };
// let {name,marks=60}=student;
// console.log(name);
// console.log(marks);



// const marks={
//     section1:{alpha:15,beta:16},
//     section2:{alpha:-31,beta:19}
// };
// const {section1:{alpha:alpha1,beta:beta1}}=marks;
// console.log(alpha1,beta1);



// let student ={
//     name:"Ritik",
//     address:{
//         city:"Delhi",
//         pincode:110001
//     }
// };
// let {address:{city,pincode}}=student;
// console.log(city);
// console.log(pincode);



// let student ={
//     name:"Aman",
//     marks:90,
//     age:25
// };
// let {name,...rest}=student;
// console.log(name);
// console.log(rest);



// let obj = {name:"John",age:30};
// let jsonString = JSON.stringify(obj);
// console.log(jsonString);



// let jsonData = '{"name":"John","age":30}';
// let obj = JSON.parse(jsonData);
// console.log(obj.name);
// console.log(obj.age);



// let arr = [ 10, 20, 30, ];
// console.log(arr.length);

// let arr =[1,2,3];
// console.log(arr.toString());


// let arr = [10,20,30];
// console.log(arr.at(1));
// console.log(arr.at(-1));

// let arr1 = ["A","B","C"];
// console.log(arr1.join("-"));


// let arr = [1,2,3];
// arr.pop();
// console.log(arr);

// let arr1 = [1,2];
// arr1.push(3);
// console.log(arr1);

// let arr2 = [1,2,3];
// arr2.shift();
// console.log(arr2);

// let arr3 = [2,3];
// arr3.unshift(1);
// console.log(arr3);

// let arr = [1,2];
// console.log(Array.isArray(arr));

// let arr1 = [1,2,3];
// delete arr1[1];
// console.log(arr1);

// let a=[1,2];
// let b=[3,4];
// console.log(a.concat(b));

// let arr = [1,2,3,4];
// console.log(arr.copyWithin(0,2));

// let arr1 = [1,[2,3],4];
// console.log(arr1.flat());

// let arr2 = [1,2,3,4];
// console.log(arr2.slice(1,3));

// let arr=[1,[2,3],4];
// console.log(arr.flat());

// let arr1=[1,2,3,4];
// console.log(arr1.slice(1,3));

// let arr=[1,2,3];
// arr.splice(1,1);
// console.log(arr);

// let arr=[1,2,3];
// let newarr=arr.toSpliced(1,1);
// console.log(newarr);

// let arr1=[10,20,30,20];
// console.log(arr1.indexOf(20));

// let arr2=[10,20,30,20];
// console.log(arr2.lastIndexOf(20));

// let arr3=[10,20,30];
// console.log(arr3.includes(20));

// let arr4=[10,25,30];
// let result=arr4.findLast(x=>x>20);
// console.log(result);

// let arr5=[10,25,30];
// let result1=arr5.findLastIndex(x=>x>20);
// console.log(result1);

// let arr=["banana","apple","cherry"];
// arr.sort();
// console.log(arr);

// let arr1=["a","b","c"];
// arr1.reverse();
// console.log(arr1);

// let arr2=["banana","apple","cherry"];
// let newArr=arr2.toSorted();
// console.log(newArr);
// console.log(arr2);

// let arr3=["a","b","c"];
// let newArr1=arr3.toReversed();
// console.log(newArr1);


// let students = [
//     {name:"Ridhi",marks:80},
//     {name:"Tanu",marks:90},
//     {name:"Parth",marks:75}
// ];
// students.sort((a,b)=>a.name.localeCompare(b.name));
// console.log(students);

// let arr=[10,2,5,1];
// arr.sort((a,b)=>a-b);
// console.log(arr);
// arr.sort((a,b)=>b-a);
// console.log(arr);

// let arr1=[1,2,3,4];
// arr.sort(()=>Math.random()-0.5);
// console.log(arr1);

// console.log(Math.min(10,20,5));
// let arr=[10,20,5];
// console.log(Math.min(...arr));

// console.log(Math.max(10,20,5));
// let arr1=[10,20,5];
// console.log(Math.max(...arr1));


// function myMin(arr){
//     let min =arr[0];
//     for(let i=1;i<arr.length;i++){
//         if(arr[i]<min){
//             min=arr[i];
//         }
//     }
//     return min;
// }
// console.log(myMin([10,5,20]));


// let arr=[1,2,3];
// arr.forEach(x=>console.log(x*2));

// let arr1=[1,2,3];
// let result=arr1.map(x=>x*2);
// console.log(result);

// let arr2=[1,2,3];
// let result1=arr2.flatMap(x=>[x,x*2]);
// console.log(result1);

// let arr=["A","B","C"];
// let result=arr.reduceRight((acc,x)=>acc+x);
// console.log(result);

// let str="ABC";
// let arr=Array.from(str);
// console.log(arr);

// let arr=["A","B","C"];
// for(let key of arr.keys()){
//     console.log(key);
// }

// let arr1=["A","B"];
// for (let [i,val]of arr1.entries()){
//     console.log(i,val);
// }

// let arr2=[1,2,3];
// let nnewArr=arr2.with(1,99);
// console.log(nnewArr);




// let obj1 = {a:1};
// let obj2 = Object.assign({},obj1);
// console.log(obj2);


// let obj1 = {a:1};
// let obj2 = {b:2};
// let merged = Object.assign({},obj1,obj2);
// console.log(merged);



// const obj = {a:1};
// Object.assign(obj,{a:2},{b:3});
// console.log(obj);



// const obj = {a:1};
// const copy = obj;
// copy.a=5;
// console.log(obj.a);



// setInterval(function(){
//     console.log("Runs every 1 second");
// },1000);


