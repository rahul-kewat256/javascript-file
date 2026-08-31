// let arrayConstructor1= new Array()
// arrayConstructor1[0]="rahul";
// arrayConstructor1[1]="rahu";
// arrayConstructor1[2]="ketul";
// arrayConstructor1[3]= 4;
// console.log(arrayConstructor1)


//1)leetcode
// let twoSum = function(nums,target){
//  const numMap={};
//  for(let i=1; i<nums.length; i++){
//     const complement = target-nums[i];
//     if(complement in numMap){
//      return [complement[numMap],i];
//     }
//     numMap[nums[i]] = i;
//  }
// }
//

//console.log(twoSum)

// let arr= [2,3,4,5,232]; 
// let max=arr[0];
// for(let i=1; i<arr.length; i++){
//   if(arr[i] > max){
//     max=arr[i];
//   } 
// }
// console.log("largestNumber",max);

// let arr=[2,1,4,56,0];
// let min = arr[0];
// for(let i=0; i<=arr.length; i++){
//    if(min>arr[i]){
//     min=arr[i]
//    }
// }
// console.log("minimum number",min)

// function reverseArray(arr){
//    let left=0; right=arr.length-1;
//    while(left<right){
//       [arr[left], arr[right]] = [arr[right],arr[left]];
//       left++;
//       right--;
//    }
//    return arr;
// }
// console.log(reverseArray([1,2,3,5,6,6]))

// check if arr is sorted ##

//function isSorted(arr){
//    for(let i=1; i < arr.lenght; i++){
//       if(arr[i] < arr[i-1]) return false;
//    }
//    return true;

// }
// console.log(isSorted([1,3,2]));

//  function findMix(arr){
//    let mix=arr[0];
//    for(let i=0; i=>arr.length; i++){
//       if(mix>arr[i]){
//          min=arr[i];
//       }
//    }
//  }
//  console.log(findMix([1,2,3,4,56]));
// let arr=[1,2,3,4,5,6];
// let max = arr[0];
// for(let i=1; i<arr.length; i++){
//    if(arr[i] > max){
//       max = arr[i];
//    }

// }
// console.log(max);


//  function findMax(arr){
//     let max = arr[0];
//     for(let i=1; i<arr.length; i++){
//        if(arr[i] > max){
//           max=arr[i];
//        }
//     }
//     return max;
//  }
//  console.log(findMax([1,2,3,4,5,6,7,8]))

// function findMaxMin(arr){
//    if(arr.length === 0)return null;
//    max=arr[0];
//    min=arr[0];
//    for(let i=1; i<arr.length;i++){
//       if(arr[i] > max){
//          max=arr[i];
//       }
//       if(arr[i] < min){
//          min=arr[i];
//       }
//    }
//    return {max, min}
// }
// console.log(findMaxMin([1,2,3,4,54,5,6,7,78,98,2]))

// function reverseArray(arr){
//     let left=0; right=arr.length-1;
//     while(left<right){
//        [arr[left], arr[right]] = [arr[right],arr[left]];
//        left++;
//        right--;
//     }
//     return arr;
//  }
//  console.log(reverseArray([1,2,3,5,6,6]))

//### sorted;

// function isSorted(arr){
//    if(arr.length <= 1)return true;
//    for(let i=1; i<arr.length; i++){
//       if(arr[i] < arr[i-1]){
//          return false;
//       }
//    }
//    return true
// }
// console.log(isSorted([5, 3, 4, 2, 1]))
// console.log(isSorted([1,2,3,4,5,6]))

//## rotate Array

// function rotateArray(arr,k){
//    k=k%arr.length;
//    return [...arr.slice(-k),...arr.slice(0,-k)];
// }
// console.log(rotateArray([1,2,3,4,5],2))


// function moveZeros(arr){
//    let index=0;
//    for(let num of arr){
//       if(num !==0) arr[index++]=num;
//    }
//    while(index<arr.length) arr[index++]=0;
//    return arr;
// }
// console.log(moveZeros([0,1,0,30,0 ,0]))
// if([]==true){
//   console.log("rahul is absent");
// }
// else{
// console.log("rahul is persent");
// }

// let object = {
//      a:{
//       b:undefined,
//      }
// }
// console.log(object.a?.b?.c?.d??"rahul");

// var  abc =25;
// if(function f(){}){
//    abc= abc+typeof f;
// }
// console.log(abc)

// var a=200;
// {
//    var a=400;
// }
// let b=a;
// {
//    let b=-400;
// }
// console.log(b);


//## insertion in end
// let arr =[1,2,3,4,5,56]
// //arr.push(57)
//  console.log(arr)

//##insertion in the fast

//  let arr=[1,2,3,4,5,6];
//  arr.unshift(3);
//  console.log(arr);

//#deletion in array methode

// let arr=[1,2,3,4,5,6,7];
// arr.pop();
// console.log(arr);  delete the last index

// let arr=[1,2,4,5,6,7,8];
// arr.shift();
// console.log(arr)  delete the fast index;

// function linearSearch(arr,target){
//     for(let i=0; i<arr.length;i++){
//         if(arr[i]===target)return i;
//     }
//     return -1;
// }
// let arr=[1,3,5,7,8,9];
// console.log(linearSearch(arr,7))

// let arr=[1,2,3];
// let sum= 0;
// for(let i=0; i<arr.length; i++){
//     sum= sum + arr[i];
    
// }
// console.log(sum);

// let arr=[234,45,65,67];
// let max = arr[0];
// for(let i=1; i>arr.length;i++){
//   if(arr[i]>max){
//     max=arr[i];
//   }
// }
// console.log(max)
// function secondLargest(arr){
//   if(arr.lenght<2) return -1;

// let uniqueArr=[...new Set(arr)];
// if (uniqueArr.length<2)return-1;
// uniqueArr.sort((a,b)=>b-a);
// return uniqueArr[1];
// }
// console.log(secondLargest([1,2,3,45,5,6,7]));

// function secondLargest(arr){
//   if(arr.length < 2){
//     return null; // not enougth element
//   }
//   let first = -Infinity;
//   let secons= -Infinity;
//   for(let num of arr){
//     if(num > first){
//       second = first;
//       first = num;
//     }
//     else if(num > second && num < first){
//       second = num;
//     }
// }
// return second === Infinity ? null : second;
// }
// console.log(secondLargest([1,2,3,4,5,5,56]))


// ## Third largest element in array

// function thirdLargest(arr){
//   if(!Array.isArray(arr)) throw new TypeError('Inpute must be array');
//   if(arr.length < 3)return undefined ;
//   let first = Number.NEGATIVE_INFINITY;
//   let second=Number.NEGATIVE_INFINITY;
//   let third = Number.NEGATIVE_INFINITY;
//   for(leti=0; i<=arr.length;i++){
//     const num =  arr[i]
//   }
//   if (num > first ){
//     third = second;
//     second = first ;
//     first = num ;
//   }
//   else if (num > third){
//     third = num
//   }
//   return third;
// }
// console.log(thirdLargest([12,3,456,,6]))


//stack using in array; 

// let stack = [10,30,40];
// // pop operation 
// function pop(stack){
//   if(stack.length === 0){
//     console.log("stack underflow");
//     return null;
//   }
//   return stack.pop();
// }
// console.log(pop(stack));// remove last element
// console.log(stack)

// class Stack {
//   constructor(){
//     this.items=[]
//   }
//   // push operation 
//   push(element){
//     this.items.push(element);
//   }
//   //pop operation
//   pop(){
//     if(this.items.length === 0){
//       console.log("Stack underflow");
//       return null;
//     }
//      return this.items.pop();
//   }
//   //peek (see top element)
//   peek(){
//     return this.items[this.items.lingth-1];
//   }
//   isEmpty(){
//     return this.items.length ===0;
//   }
// }
// let stack= new Stack();
// stack.pop(10);
// stack.push(20);
// stack.peek() 
// console.log(stack.pop());
// console.log(stack.pop());

// console.log(stack.items);

// function name(arr){
// let char = name.split('').reverse().join('');
// console.log(char)
// }console.log(name(["wrewfewf"]))

// ARRAy ###

// class MyArray{
//      constructor(){
//         this.length=0;
//         this.data = {};
//      }

//      push(items){
//         this.data[this.lenght]=items;
//         this.length++;
//         return this.length;
        
//      }
// }
// const myArray = new MyArray();
// myArray.push("ketul");
// myArray.push("netu");
// //myArray.push("rahu");
// console.log(myArray);


// let arr = [2,3,4,5];
// arr.push("rahuul");
// console.log(arr

// class myArray{
//    constructor(){
//        this.data=[];
//        this.length=0;
//    }
//    push(items){
//       this.data[this.length]=items;
//       this.length++;
//    }
// }

// let arr= new myArray();
// arr.push(1);
// arr.push(4);
// arr.push(3);
// arr.push(2);
// arr.push("rahul");

// console.log(arr.data);
// console.log(arr.length);


// class Stack{
//   constructor(){
//     this.items=[];
//   }
//   push(element){
//     this.items.push(element);
//   }
//   pop(){
//     return this.items.pop();
//   }
// }
// let stack=new Stack();
// stack.push(23);
// stack.push(24);
// stack.pop()
//console.log(stack.items);

// const arr=[2,3,4,5,6];

// console.log(arr[0]);
// console.log(arr[arr.length-1])

// const arr = [1,3,4,6,5];
// console.log(arr.length);

// const arr=[1,2,3,4,5,6];
// for(let i=0; i<arr.length; i++){
//     console.log(arr[i]);
// }

// class Stack{
//     constructor(){
//         this.items=[];
//     }
//     push(element){
//         this.items.push(element)
//     }
// }
// let stack = new Stack();
// stack.push(1);
// stack.push(2);
// stack.push(3);
// stack.push(4);
// stack.push(5);
// console.log(stack.items);

// let student = [
//     {name:"rahul ", age:21, mobail:9219656755},
//     {nmae:"ketul",age:19,mobail:7390059244}
// ]
// console.log(student)

// let student2 = {
//     name:"ramgovind",
//     age:24,
//     mobail:6307283189
// }
// if(student.age < student2){
//     console.log("sunaina")

// }else{
//     console.log("anchal")
// }

// let myArray =new Array(6).fill("#");
// console.log(myArray);

// let arrFrom=  Array.from("fewjnwewewvbje")
// console.log(arrFrom);

// let nums =[2,3,4,5];
//     nums.map((nums)=>{
//         console.log(nums*nums)
//     })


//third largest number of array

// 

//  
// const animal=["cat","dog","cow","horse","mouse"];
// for(let i=0; i<animal.length; i++){
//       console.log(animal[i].toUpperCase());
      
// 

// while loop;
// const animal =["cat", "dog", "mouse", "house","cow"];
// let i=0;
// while(i<animal.length){
//       console.log(animal[i].toUpperCase());
//       i++;
      
// }

// function reverseString(str){
//       let newString = "";
//       for(let i=str.length-1; i>=0; i--){
//             newString += str[i];
//       }
//       return newString
// }
// console.log( reverseString("satyam"));


// let a=10;
// let b=32;
// let c;
// c=a;
// a=b;
// b=c;
// console.log("a=",a,"b=",b);

// let arr=[1,2,3,4,5];
// let e=0;
// arr.unshift(e);
// console.log(arr);

// let a = [10,20,30,40,50];
// let e=60;
// a.push(e);
// console.log(a);

// let b=[1,2,3,4,5];
// b.pop();
// console.log(b);

// let a=[1,2,3,4,5];
// let res=a.shift();
// console.log(res);

// function reverseNumber(arr) {
//        const reverseData = [];
//       for (let i = arr.length - 1; i >= 0; i--) {
//             //console.log(arr[i]);
//             reverseData.push(arr[i]);
//       }
//       return reverseData;
// }
// console.log(reverseNumber([1, 2, 3, 4, 5, 6, 7, 8]));

// class Stack{
//       constructor() {
//         this.items = [];
//       }
//       popelement(element){
//             this.items.push(element);
//       }
// }
// console.log(new Stack())
// const stack = new Stack()
// stack.popelement(3);
// console.log(stack);


// function reverseString(str) {
//        const reverseStr = "";
//        const strLength = str.length - 1;
//       for (let i = strLength; i >= 0; i--) {
//             //console.log(arr[i]);
//             //reverseStr.push(str[i]);
//             return reverseStr;
//       }
//       // return reverseStr;
// }
// console.log( reverseString("rahul") );

// var a=2;
// var a=4;
//     a=5;
// console.log(a);

// let a =3;
// let a =4;
// console.log(a);// 'a' has already declared

// const a= 5;
// const a = 4;
// console.log(a);// 'a' has already declared

// function reverseStr(str){
//       const reverseString = [];
//       const stringlength = str.length-1
//      for(let i= stringlength; i>=0; i--){
//       //console.log(str[i]);
//       reverseString.push(str[i])
      
//      }
//      return reverseString;
// }

// console.log(reverseStr("rahul"))

// function reverseStr(str){
//       let  result = "";
//       const stringLength = str.length-1;
//       for(let i= stringLength; i>=0; i--){
//             //result = result + str[i];
//             result =+ str[i];
//       }
//       return result;
// }
// console.log(reverseStr("rahul"))

// 
 

// function reverseNum(arr){
//     let reverseNum = [];
//     for(let i=arr.length-1; i>=0; i--){
//        reverseNum.push(arr[i]);
//     }
//     return reverseNum
// }
// console.log(reverseNum([1,2,3,4]));

// function sumNum(arr){
//     let sum = 0;
//     for(let i=0; i < arr.length; i++){
//         //console.log(arr[i]);
//         //sum =+ arr[i];
//         sum = sum + arr[i];
//     }
//     return sum;
// }
// console.log(sumNum([1,2,3,4]))

//  function existNum(arr, num){
//     for(let i= 0; i < arr.length; i++){
//          if(arr[i] === num){
//              return true;
//          }
//      }
//      return false;
//  }
//  console.log(existNum([1,2,3,4],7))

// function dublicateNum(arr){
// let uniqueArr = [];
// for(let i=0; i<arr.length; i++){
//     if(!uniqueArr.includes(arr[i])){
//         uniqueArr.push(arr[i]);
//     }
// }
//  return uniqueArr;
// }
// console.log(dublicateNum([1,1,2,3,3,3,3,45,5]))

// function countEvenOddNum(num){
//     let even = 0;
//     let odd = 0;
//     for(let i = 0; i < num.length; i++){
//         //console.log(num[i])
//         if(num[i] % 2 === 0){
//             even++;
//            //console.log(even,"even")
//         }
//         else{
//             //console.log(odd,"odd")
//             odd++;
//         }
//     }
//     return {even, odd}
// }
// console.log(countEvenOddNum([8,1,3]))

// function findSecondLargest(arr){
//     let largest = -Infinity;
//     let secondLargest = -Infinity;
//     for(let i = 0; i < arr.length; i++){
//         if(arr[i] > largest){
//             secondLargest = largest; 
//             largest = arr[i];
//         }
//         else if(arr[i] > secondLargest && arr[i] !== largest){
//             secondLargest = arr[i];
//         }
//     }
//     return secondLargest;
// }
// console.log(findSecondLargest([]))

// 

// function reverseArr(arr){
//     let reversed = [];
//     for(let i= arr.length-1; i >= 0; i--){
//         reversed.push(arr[i]);
//     }
//     return reversed;
// }
// let arr = [1,2,3,4,5,6]
// console.log(reverseArr(arr))

// function rotateArray(arr,k){
//     k= k % arr.length;
//     reverse(arr,0,arr.lenght-1);
//     reverse(arr,0,k-1);
//     reverse(arr,k,arr.length);
//     return arr;
// }
// function reverse(arr, start, end){
//     while(start > end){
//         [arr[start], arr[end]] = [arr[end], arr[start]];
//         start++;
//         end--;
//     }
// }
// let arr = [1,2,3,4,5,6,7,8];
// console.log(rotateArray(arr,3)) 

// function reverseArr(arr){
//     let reversed = [];
//     for(let i=arr.length-1; i>=0; i--){
//         reversed.push(arr[i]);
//     }
//     return reversed;
// }
// console.log(reverseArr([1,2,3,4,5,6]))

// function reverseStr(str){
//     let reversed = [];
//     for(let i= str.length -1; i>=0; i--){
//          reversed.push(str[i]);
//         }
//         return reversed;
// console.log(reverseStr("nj"))
// function reverseArrInGroup(arr,k){
//     for(let i=0; i<arr.length; i += k){
//         let start = i;
//         let end = Math.min(i+k-1, arr.length-1);
//         while(start < end){
//             [arr[start] , arr[end]] = [arr[end] , arr[start]];
//             start++;
//             end--;
//         }
//     }
//     return arr;
// }
// console.log(reverseArrInGroup([1,2,3,4,45,4],2))

// console.log([] === false);
 //console.log([] == ![]);
//console.log([] === 0)

//console.log({} == false);
//console.log({} == !{});
//console.log(1 + + '2'+'2')
//console.log(1 -'3' +'2')
//console.log(0.1 + 0.2 === 0.30000000000000004)
// 

// function sumOfNaturalNum(n){
//     sum = 0;
//     for(let i=0; i<=n; i++){
//         sum = sum+i;
//     }
//     return sum;
// }
// console.log(sumOfNaturalNum(10))


// let age = 12;
//  age =13
//  console.log(age);

// const auther = 'rahu';
// auther = 'sattu';
// console.log(auther);
// 

// function findLargNum(arr){
//     max = arr[0];
//     min = arr[0];
//     for(let i= 0; i<=arr.length; i++){
//         if(max < arr[i]){
//             max =+ arr[i]
//             if(min > arr[i]){
//             min =+ arr[i];
//             }
//         }
//     }
//     return max - min;
// }
// console.log(findLargNum([3,4,23,5]));

// 
//        class Solution {
//     largestElement(nums) {
//      let max = nums[0];
//      for(let i=0; i < nums.length; i++){
//          if(max < nums[i]){
//             max = nums[i]
//          }
//      }
//      return max
//     }
// }
// const obj = new Solution();
// console.log(obj.largestElement([3, 3, 0, 99, -40]))

// class solution{
//     secondLargest(nums){
//         let largest = -Infinity;
//         let secondLargest = -Infinity;
//         for(let i=0; i < nums.length; i++){
//               if(nums[i] > largest){
//                 secondLargest = largest;
//                 largest = nums[i]; 
//               }
//               else if(nums[i] > secondLargest && nums[i] !== largest){
//                 secondLargest = nums[i]
//               }
//         }
//           return secondLargest;
//     }
// }

// const obj = new solution()
// console.log(obj.secondLargest([1,3,5,6]))

// function check(num){
//   let count = 0;
//   let n = num.length;
//   for(let i=0; i < n.lenght; i++){
//     if(num[i] > num[(i+1) % n]){
//       count++;
//     }
//   }
//   return count <= 1
// }

// console.log( check([3,4,5,1,2]))

// function duplicateNum(nums){
//   if(nums == 0){
//     return 0;
//   }
//   let k=1;
//   for(let i=1; i<nums.length; i++){
//     if(nums[i] !== nums[i-1]){
//       nums[k] = nums[i];
//       k++;
//     }
//   }
//   return k;
// }
// let nums = [1,1,2]
// let k= duplicateNum(nums);
// console.log(k)

// function rotate(nums,k){
//    k = k % nums.length;
//   for(let i=0; i<k; i++){
//     nums.unshift(nums.pop());
//   }
//   return nums;
// }
// console.log(rotate([1,2,3,4,5,6,7],3))

// function moveZeroes(nums){
  
//   for(let i=0; i<nums.length; i++){
//       if(nums[i] === 0){
//         nums.splice(i,1)
//         nums.push(0)
//         i--;
//       }
//   } 
//   return nums
  
// }
// console.log(moveZeroes([1,2,0,1,0,1]))

// class Solution {
//     longestSubarray(nums, k) {
//         let maxLength = 0;
//        for(let i=0; i<nums.length; i++){
//         let sum =0;
//         for(let j=i; j<nums.length; j++){
//             sum += nums[j];
//             if(sum == k){
//                 let length = j-i+1;
//                 maxLength = Math.max(maxLength,length)
//          }
//         }
//        }
//        return maxLength
//     }
// }
// let obj =  new Solution()
// console.log(obj.longestSubarray( [10, 5, 2, 7, 1, 9],15))
  

// function sortColore(nums){
//     let low = 0;
//     let mid = 0;
//     let high = nums.length-1;
//     while(mid <= high){
//         if(nums[mid] == 0){
//             [nums[low], nums[mid]] = [nums[mid], nums[low]];
//             low++;
//             mid++;
//         } else if(nums[mid] === 1){
//             mid++;
//         }
//         else{
//             [nums[mid], nums[high]] = [nums[high], nums[mid]];
//             high--;
//         }
//     }
//     return nums;
// }
// console.log(sortColore([2,0,2,1,1,0]))

// function majorityElement(arr){
//     let candidate = null;
//     let count = 0;
//     for(let num of arr){
//         if(count === 0){
//             candidate = num;
//         }
//         count += num === candidate ? 1 : -1;
//     }
//     return candidate;
// }
// console.log(majorityElement([3,2,3]))

// function findPalindrome(str){
//     for(let i=0; i<str.length / 2; i++){
//         if(str[i] !== str[str.length -1 -i]){
//             return false;
//         }
//     }
//     return true;
// }
// console.log(findPalindrome('mom'))

    // 
    
    // 
    
    // 
    
    function removeDublicateNum(nums){
        let dublicate = [];
        for(let i=0; i<nums.length; i++){
            if(!dublicate.includes(nums[i])){
              dublicate.push(nums[i])
            }
        }
        return dublicate;
    }
    console.log(removeDublicateNum([1,2,2,3,3,4,4,5]))