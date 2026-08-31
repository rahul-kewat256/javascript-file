// let a=1;
// let b=2;
// let c;
// c=a;// a=1;c=1;
// a=b;//b=2; a=2;
// b=c;//a=2;
// console.log("a=",a);
// console.log("b=",b);

  // toString() method
// let text = "hello rahul nishad";
// let result= text.toString();
// console.log(result)


//split() method
//  let word = "hello satyam nishad";
//  let result= word.split(" ");
//  console.log(result);

//revers() method
//  let number=[1,2,3,4,5,6,7,8,9];
//  let result= number.reverse();
//  console.log(result);

// join mettod();
//  let sentence =["rahul","satyam"]
//  let result = sentence.join("");
//  console.log(result);
 
// const isPlindrome = function(x) {
//     return x === +x.toString().split(" ").reverse().join("");
// };
//  const res=isPlindrome = function(x);
// console.log(res);

  // object 
// const storData ={
//   name:"Rahul nishad",
//   dob:1/5/2005,
//   emailId:"rahul@gmail.com",

// }
// console.log(storData);

// //object array sytax

// let student =[
//   {name:"Rahul nishad",village:"pakari bujurg ghosi",number:9219656755,emailId:"rahul@gmail.com"},
//   {name:"Satyam nishad",village:"pakari khurd ghosi",number:7390059244,emaiId:"satyam@gmail.com"}
// ]
// console.log(student);


//using the array constructor,
// let studentName=new Array();
// studentName[0]="rahul";
// studentName[1]="ketul";
// studentName[2]="Deepak";
// studentName[3]="Ramgovind";
// console.log(studentName);


//fill array
// let filledArray=new Array(5).fill(3);
// console.log(filledArray);


//array.of
// let ofArray= Array.of("rahul","ketul","satyam");
// console.log(ofArray);

//array.from rule
// let fromArray=Array.from("hello");
// console.log(fromArray);

//sparseArray rull
// let sparseArray=(2,4);
// console.log(sparseArray);

//how to access to array elements
// let array=["rahul","ketul","deepak","ramagovind"];
// console.log(array[0]);


//let fruits=["Apple","banana","manogo"];
// let fruit1=fruits[0];
// let fruit2=fruits[1];
// let fruit3=fruits[2];
// console.log(fruit1,fruit2,fruit3);


  //Iterating over an array
// let fruits=["Apple","Banana","mango"];
// for(let i=0;i<=3;i++){
//   console.log(fruits[i]);
// }

// for of loop to use Iterating;
// let studentName=["rahul","ketul","satyam","aniket"];
// for(let student of studentName){
//   console.log(student);
// }

//for each loop use to iteration;
// let fruit=["mango","apple","banana"];
// for(let i=0; i<fruit.length;i++){
//   console.log(fruit[i]);
// }

// fruit.forEach((fruit)=> console.log("forEach =",fruit));

//push method use array allocated by array end place;
// let fruit=["apple","mango","banana"];
// fruit.push("grapes");
// console.log(fruit);

//pop methode use in arrar remove the last element in array 
//shift methode the remove the array fast element
//unshift methode add to the array fast element
//  let student=["Rahul","vignesh","aniket","samir"];
//  const newName=student.pop();
//  console.log(newName);

//  const newStudent=student.shift();
// console.log(newStudent);
// console.log(student);
// student.unshift("satyam");
// console.log(newStudent);
// const num=[2,3,4,5,6];
// let squireNum=num.map((num)=>num*num);
// console.log(squireNum);

// let arrayconstrustor1 = new Array();
// arrayconstrustor1[0]=3;
// arrayconstrustor1[1]=5;
// console.reversString(inputeString)log(arrayconstrustor1)

// let arrayConstrutor2 = new Array("rahul","ketul");
// console.log(arrayConstrutor2);

// let filldeArray = new Array(8).fill(9);
// console.log(filldeArray);

// let fromArrar = ArrayBuffer.



// (4)

// function reversString(inputeString) {
  
//   if(typeof inputeString !== 'string'){
//     throw new Error('only string is allowed');
//   }
//   let result="";
//   for(let i=inputeString.length-1; i>=0; i--){

//     result = result + inputeString[i];
//   }
//     return result;
// }

// console.log(reversString("24235435"));


//  finde the factorial number

// function factorialNum(inputNumber){
//   if(inputNumber < 0){
//     throw new Error("please take 1 greater nomber");
//   }
//   let result=1;
//   for(let i=1; i<=inputNumber; i++){
//     result = result*i;
//   }
//     return result;
// }
// console.log(factorialNum(-1)); 

// function simpleHash(key,maxValue){
//   let totle = 0;
//   console.log(key,maxValue)
//   for(let i= 0; i<=key.length; i++){
//     //console.log(key[i], key[i].charCodeAt(0));

//     let asciicode=key[i].charCodeAt(0);
//     totle = totle+asciicode;
//   }
// }
//   console.log(simpleHash("abcdefghijklmnop",50));

//  function findeLeapYear(inputmonth){
//     if(inputmonth%2 === 0){
//       return "this is leap year";
//     }
//     else{
//       return "this is not leap year"
//     }
//   }
 
//  console.log(findeLeapYear(2027))


// function digitSumNum(inputSum){
//    let sum=0;
//      if(inputSum<=1){
//        throw new Error("please take a positive number");
//      }
//    for(let i=1; i<=inputSum; i++){
//      sum= sum +i;
//       }
//    console.log(sum);
//  }
//  console.log(digitSumNum(7))

//  function muntipalNum(tableof,tabletill){
//   let result ="";
  
//   for(let i=1; i<=tableof; i++){
//       for(let j=1; j<=tabletill;j++){
//        result += `${i}*${j} = ${i*j}\n`;
//       } 
//    }
//    return  result;
//  }
// console.log(muntipalNum(9,5))

// function findThebigestNum(inputeTheArrar){
//   console.log(inputeTheArrar)
//   let bigestNum = inputeTheArrar[0];
//   for(let i=1; i<inputeTheArrar.length; i++){
//     if(inputeTheArrar[i] > bigestNum){
//        bigestNum = inputeTheArrar[i]
//     }
//     return bigestNum
//   }
// }
// console.log(findThebigestNum([6,7,8,9]))


// function naturalSumNum(n){
//   let sum =0;
//   for(let i=1; i>=n; i++){
//     sum= sum+i;
//   }
//   return sum;
// }
// console.log(naturalSumNum(4))


// function sumNatural(n) {
//   let sum = 0;
//   for (let i = 1; i <= n; i++) {
//     sum += i;
//   }
//   return sum;
// }

// console.log(sumNatural(5)); // Output: 15


// function simpleInteret(p,r,t){
//   let si=(p*r*t)/100;
//   return si;
// }
// console.log(simpleInteret(100,20,2))

// class Solution {
// constructor(p,r,t){
//     this.p=p;
//     this.r=r;
//     this.t=t;
// }
// calculate(){
//     let si=(this.p*this.r*this.t)/100;
//     return si;
// }
  
// }
// let calculater = new Solution(100,20,2)
// console.log("simple interest is:",calculater.calculate())/

// function palindrome(inputeStrin){
//   //console.log(inputeStrin);
//   for(let i=0; i<=inputeStrin.length; i++){
//    if(inputeStrin[i] !== inputeStrin[inputeStrin.length-1-i]){
//     return false;
//    }
//   }
//   return true
// }
// console.log(palindrome("mam"))

// function multiNum(base,exponent){
//   let result =1;
//   for(let i=1; i<=exponent;i++){
//   result = result * base;
//   }
//   return result;
// }
// console.log(multiNum(2,3));

// function countVowelConsonant(inputeString){
//   console.log(inputeString);
//   const vowels="aeiou";
//   const consonants="bcdfghjklmnopuvwxyz";

//   let vovelsCount=0;
//   let consonantsCount=0;
//   for(let i=0; i<inputeString.length; i++){
//     console.log(inputeString[i]);
//     if(vowels.includes(inputeString[i])){
//       vovelsCount++;
//     }
//     else if(consonants.includes(inputeString[i])){
//       consonantsCount++;
//     }
//   }
//   return {vovelsCount,consonantsCount}
// }
// console.log(countVowelConsonant("aeig"))

// function twosum(nums,target){
//   const numMap={}//object to store number and its index
//   for(let i=0; i<nums.length; i++){
//     const num = nums[i];
//     const complement = target - num;
//     if(complement in numMap){
//       return [numMap[complement],i]
//     }
//     numMap[num]=i;
//   }
// }
// console.log(twosum([2,3,4,5,6],8));

// class sumDigiteCalculator {
//   static getDigitSum(n){
//     let sum =0;
//     while(n<0){
//         sum = sum+n%10;
//         n=Math.floor(n/10);
//     }
//     return sum;
//   }
  
// }
// console.log(sumDigiteCalculator.getDigitSum(124345))


// function findTheFactors(inputeTheNumber){
//   if(inputeTheNumber < 1){
//     throw new Error("inpute number greater then 1")
//   }
//     let result = [];
//   for(let i=1; i<=inputeTheNumber; i++){
//     if(inputeTheNumber % i === 0){
//       result.push(i);
//       console.log(i, "is a factor");
//     }
//     else{
//       console.log(i, "is a not factor");
//     }
//   }
//    return result;
// }
// console.log(findTheFactors(4))

// class Solution {
//     isPowerOfAnother(X, Y) {
//         if (X === 1) {
//             return Y === 1;
//         }

//         let power = 1;
//         while (power < Y) {
//             power *= X;
//         }

//         return power === Y;
//     }
// }

// const test1 = new Solution();
// console.log(test1.isPowerOfAnother(3, 28));   // true
   

//function findTheFactorialNum(positiveInput){
  //if(positiveInput < 1){
   // throw new Error("inpute should be greater then postitiveNum")
  //}
 
  // for(let i=1; i<=positiveInput; i++){
  //   if(positiveInput % i === 0){
  
  //     console.log(i,"this is factor number");
  //   }
  //   else{
  //     console.log(i,"this is not factor number")
  //   }
    
 // }

//}
//console.log(findTheFactorialNum(12))

// function calculateAwerage(arraryInput){
//   if (
//    arrayInput === 'string' ||
//    arrayInput === 'number' ||
//    arrayInput === 'boolean'
// ) {
//   throw new Error("only allow arrayNumber");
// }

//   let sumOfElements=0;
//   for(let i=0; i<arraryInput.length ; i++){
//        sumOfElements = sumOfElements +arraryInput[i]
//   }
//   return sumOfElements / arraryInput.length ;
// }
// console.log(calculateAwerage("qwqfq"))
// class solution {
//    constructor(p,r,t){
//     this.p=p;
//     this.r=r;
//     this.t=t;
//    }
//    calculate(){
//     let si=(this.p * this.r * this.t)/100;
//     return si;
//    }
// }
// let calculater=new solution(100,20,2);
// console.log("simple interest",calculater.calculate())


//let array=[2,3,4,5,6,7];
//console.log(array);
//console.log(array[2]);
//array.push(8);
//console.log(array);
// array.pop();
// console.log(array);

// let matrix = [
//   [1,2,3,4],
//   [5,6,7,8],
//   [9,10,11]
// ]
// console.log(matrix[2][1]);

// let arr=[12,13,14,15,16];
// // for(let i=0; i<=arr.length; i++){
// //   arr.push(17);
// //   console.log(arr[i]);
// // }
// arr.push(17)//add the last indext
// arr.unshift(11)//add fast indext
// console.log(arr);

// let arr=[1,2,3,4,5,6];
// //arr.pop();//  remove the last indext
// arr.shift()// remove the fast indext
// console.log(arr);

//searching
// let array = [23,54,65,43,23,22];
// console.log(array.indexOf(54));

//updating
// let array =[32,45,24,65,56];
// array[2]=100;
// console.log(array);

// let array =[32,45,24,65,56];
// let double = array.map(x=>x*2);
// console.log(double);
// let even= array.filter(x=>x%2 === 0);
// console.log(even);

// function linerSearch(arr,target){
//   for(let i=0; i<arr.length; i++){
//     if(arr[i] === target) {
//       return i;
//   }
// }
//  return -1;
// }
//  console.log(linerSearch([12,34,43,44,34,54],54))

// if(true){
//   //let blockVar="block scoped";
//   const blockConst="Also block scoped";
//   console.log(blockConst);
// }
// console.log(blockConst)

//temperature

// function convertToFahenheit(temperatureInCelsius){
//   let result =(temperatureInCelsius * 9 / 5) + 32;
//   result = Math.round(result);

//   return result;
// };
// console.log(convertToFahenheit(32))
//console.log(a)
//var a=12;
//console.log(a);
//var a=13
//let a = 4;
//let b = '4';
//console.log(a===b);

// let a=2;
// const b=5;
// var c= 'abcd';
// const array = [a,b,c];
// console.log(array);


// let a=5;
// let b=6;
// console.log(`value before swapping a=${a} and b=${b}`);
// let c=b;
// b=a;
// a=c;

// console.log(`vaule after swapping a=${a} and b=${b}`)
// function findLargest(arr){
//   let max = arr[0];
//   for(let num of arr){
//     if(num > max){
//       max = num; 
//     }
//   }
//   return max;
// }
// console.log(findLargest([1,2,3,4,5,6,67]))

// function findeThelargestNum(arr){
//     let max =arr[0];
//     for(let num of arr){
//        if(num>max){
//         max=num;
//        }
//     }
//     return max;
// }
// console.log(findeThelargestNum([2,3,4,5,6,6,6,]));

// var a=23;
 

// let a = 10;
// let b = 20;
// console.log("sum of a and b number" + a+b); 

// console.log("2"-1);
// console.log("3"*5);
// console.log("20"%2)
// console.log("3"+5)
// console.log("20"/2)

// let a=10;
// let b=20;
// let c;

// c=a;
// a=b;
// b=c;
//console.log("a=",a,"b=",b);
// function culculateSimpleInterest(P,I,T){
//   let multiplication = P*I*T/100;
//   console.log(multiplication);
// };
// console.log(culculateSimpleInterest(1000,5,1));

// function checkPrimeNumber(number){
//   for(let i=2; i<=number; i++){
//     if(number % 2 == 0){
//       return true;
//     }
//     else{
//       return false;
//     }
//   }
// }
// console.log(checkPrimeNumber(5));


// const studentDatabase = ["Rahul","ketul","Deepak","anchal","kabbu"];
// const findStudent = (allStudent,studentName) =>{
//   for(let i=0; i<allStudent.length;i++){
//     if(allStudent[i]===studentName){
//       console.log(`Found ${studentName}`)
//     }
//     else{
//       return 'not found'
//     }
//   }
// }
// findStudent(studentDatabase,'dena');


// const groceries= ["eggs","bread","milk","suger","flour"];
// const searchForItem = (items) =>{
//   for(let i=0; i<groceries.length; i++){
//     if(groceries[i]===items){
//       console.log(`found ${items}`)
//   }
//    else{
//     console.log(`not found ${items}`);
//    }
// }
// }
// searchForItem("milk");

// function findPairs(arr){
//   for(let i=0; i<arr.length; i++){
//     for(let j=i+1; j<arr.length; j++){
//       console.log(`pairs ${arr[i]}, ${arr[j]}`)
//     }
//   }
// }
// const numbers=[1,2,3,4,5];
// findPairs(numbers);

// 

// class solution {
//   linearSearch(nums, target){
//     for(let i=0; i<nums.length; i++){
//      if(nums[i] === target){
//        return i;
//      }
//     }
//     return -1
//   }
// }
// const obj = new solution();
// console.log(obj.linearSearch([2, 4, 5,3],3))

// class solution{
//   unionArray(nums1, nums2){
//     for(let i=0; i<nums1.length; i++){
//       if(!nums1.includes(nums2[i])){
//         nums1.push(nums2[i]);
//       }
//     }
//     return nums1; 
//   }
// }
// const obj = new solution();
// console.log(obj.unionArray([1, 2, 3, 4, 5],[1, 2, 7]))

// function missingNum(nums){
  
//   let n = nums.length;
//   let expectedSum = (n*(n+1))/2;

//   let actualSum = 0;
//   for(let i=0; i<n; i++){
//     actualSum += nums[i];

//   }
//   return expectedSum - actualSum;
// }
// console.log(missingNum([1,4,2]))

// function findMaxConsecutiveOnse(nums){
//   let count = 0;
//   let maxCount =0;
//   for(let num of nums){
//     if(num === 1){
//       count++
//     }else{
//       count = 0;
//     }
//     maxCount = Math.max(maxCount,count);
//   }
//   return maxCount;
// }
// console.log(findMaxConsecutiveOnse([1,1,0,0,1,1,1]))

// 

function longestSubarray(nums,k){
  let maxLength = 0;
  for(let i=0; i<nums.length; i++){
    let sum = 0;
    for(let j=0; j<nums.length; j++){
      sum += nums[j];
      if(sum == k){
        let length = j-i+1;
        maxLength = Math.max(maxLength, length)
      }
    }
    }
    return maxLength;
}
console.log(longestSubarray([1,2,3,4],10))