// class Stack{
//     constructor(){
//         this.items=[];
//     }
//     push(element){
//         this.items.push(element);
//     }
//     pop(){
//         return this.items.pop();
//     }
//     isEmpty(){
//         return this.items.length===0;
//     }
// }

// function reverseString(str){
//     const stack = new Stack();
//     for(let char of str){
//         stack.push(char);
//     }
//     // push characters to get reversed string.
//     let reversed = "";
//     while(!stack.isEmpty()){
//         reversed += stack.pop();
//     }
//     return reversed;
// }
// console.log(reverseString("rahul"))

// class Stack{
//    constructor(){
//     this.items=[];
//    }
//    push(element){
//     this.items.push(element);
//    }
//    pop(){
//     if(this.isEmpty())return null;
//     return this.items.pop();
//    }
//    peek(){
//     return this.items[this.items.length-1];
//    }
//    isEmpty(){
//       return this.items.length === 0;
//    }
// }
//    function isBalanced(str){
//       const stack = new Stack();
//       const pairs={
//          ")" : "(",
//          "]" : "[",
//          "}" : "{"
//       };
//       for(let char of str){
//          if(char==="(" || char==="[" || char==="{"){
//             stack.push(char);
//          }
//          else if(char === ")" || char==="]" ||char==="}"){
//             if(stack.isEmpty() || stack.pop !== pairs[char]){
//                return false;
//             }
//          }
//       }
//       return stack.isEmpty();
//    }
//    console.log( isBalanced("(()())"))

// function isBalanced(s){
//    const stack = [];
//    const breakets = {
//       ')' : '(',
//       '}' : '{',
//       ']' : '['
//    }
//    for(let char of s){
//       if(char === '(' || char === '[' || char ==='{'){
//          stack.push(char);
//       }
//       else if(char === ')' || char === ']'|| char === '}'){
//          if(stack.length === 0 || stack.pop() !== breakets[char]){
//             return false;
//          }
//       }
//    }
//    return stack.length === 0;
// }
// console.log(isBalanced("(){}[]"));
// console.log(isBalanced("(){}[}"))

// class Stack {
//    constructor(){
//       this.items = [];
//    }
//    push(element){
//       this.items.push(element);
//    }
//    pop(){
//       if(this.items.length == 0){
//          throw new Error("No item to pop")
//       }
//       return this.items.pop();
//    }
//    peek(){
//       if(this.items.length === 0){
//          return "null"
//       }
//         return this.items[this.items.length-1]
//    }
//    isEmpty(){
//       return this.items === 0;
//    }
//    size(){
//       return this.items.length;
//    }
// }
// const stack = new Stack();
// stack.push();
// stack.pop()
// stack.size()
// stack.isEmpty()
// console.log(stack.size());
// console.log(stack.isEmpty())


//  function getSecondLaergest(arr){
//    let n = arr.length;
//    arr.sort((a, b) => a - b);

//    for(let i=n-2; i>=0; i--){
//       if(arr[i] !== arr[n-1]){
//          return arr[i];
//       }
//    }
//    return -1;
//  }
//  console.log(getSecondLaergest([1,2,34,5,6,7] ));
 
//## sort ##

// const fruit =["Banana","Apple","Graps","Candle"];
// fruit.sort();
// console.log(fruit);

//## reverse ##
// const myName = ["Rahul", "Kevat"];
// myName.reverse();
// console.log(myName);

const num =[4,65,767,835,23,2321];
const sorted = num.toSorted();
console.log(sorted);
