// function solution(A) {
//   const MAX = 1e6;

//   A.sort((a, b) => a[0] - b[0]);
//   const merged = [];
//   let [start, end] = A[0];
  
//   for (let i = 1; i < A.length; i++) {
//     const [L, R] = A[i];
//     if (L <= end + 1) {
//       end = Math.max(end, R);
//     } else {
//       merged.push([start, end]);
//       [start, end] = [L, R];
//     }
//   }
//   merged.push([start, end]);

//   const isPrime = new Array(MAX + 1).fill(true);
//   isPrime[0] = isPrime[1] = false;
//   for (let i = 2; i * i <= MAX; i++) {
//     if (isPrime[i]) {
//       for (let j = i * i; j <= MAX; j += i) {
//         isPrime[j] = false;
//       }
//     }
//   }

//   const seen = new Array(MAX + 1).fill(false);
//   for (const [L, R] of merged) {
//     for (let i = L; i <= R; i++) {
//       if (isPrime[i]) seen[i] = true;
//     }
//   }

//   let count = 0;
//   for (let i = 2; i <= MAX; i++) {
//     if (seen[i]) count++;
//   }

//   return count;
// }

// console.log(solution([[1,5], [2,9], [3,6]]));
// console.log(solution([[1,3], [2,3]]));     


// //11
// const MOD = 1_000_000_007n;

// // Fast modular exponentiation
// function modPow(base, exp) {
//   base = BigInt(base);
//   exp = BigInt(exp);
//   let result = 1n;
//   while (exp > 0n) {
//     if (exp & 1n) result = (result * base) % MOD;
//     base = (base * base) % MOD;
//     exp >>= 1n;
//   }
//   return result;
// }

// function solution(testCases) {
//   const results = [];

//   for (const A of testCases) {
//     const n = A.length;
//     const visited = new Array(n).fill(0);
//     let total = 1n;

//     for (let i = 0; i < n; i++) {
//       if (visited[i]) continue;

//       // Walk to find cycle
//       let stack = [];
//       let cur = i;

//       while (!visited[cur]) {
//         visited[cur] = 1;
//         stack.push(cur);
//         cur = A[cur] - 1; // move to next node
//       }

//       if (visited[cur] === 1) {
//         // Found a new cycle
//         const cycleStart = cur;
//         let k = 0;

//         // Count cycle length
//         do {
//           visited[cur] = 2;
//           cur = A[cur] - 1;
//           k++;
//         } while (cur !== cycleStart);

//         // Count total nodes in component
//         let compSize = 0;
//         for (const node of stack) {
//           if (visited[node] !== 2) {
//             visited[node] = 2;
//             compSize++;
//           }
//         }

//         const t = compSize; // edges in trees (since N edges = N nodes)
//         const ways = (modPow(2n, BigInt(t)) * (modPow(2n, BigInt(k)) - 2n + MOD)) % MOD;
//         total = (total * ways) % MOD;
//       } else {
//         // Just mark all nodes from this traversal as processed
//         for (const node of stack) visited[node] = 2;
//       }
//     }

//     results.push(Number(total));
//   }

//   return results;
// }

// // Sample test
// console.log(solution([[2, 1], [3, 1, 2]])); // [2, 6]
//  // [2, 6]
//  console.log(solution([[2,1],[2,3,1],[2,1,4,3],[2,3,4,5,6,7,8,9,10,3]]));





///22
// const MOD = 1000000007n;

// // modular exponentiation
// function modPow(base, exp, mod) {
//   base = base % mod;
//   let result = 1n;
//   while (exp > 0n) {
//     if (exp % 2n === 1n) result = (result * base) % mod;
//     base = (base * base) % mod;
//     exp = exp / 2n;
//   }
//   return result;
// }

// // modular inverse using Fermat's Little Theorem
// function modInverse(a, mod) {
//   return modPow(a, mod - 2n, mod);
// }

// // nCk modulo MOD using iterative approach
// function nCk(n, k) {
//   if (k < 0n || k > n) return 0n;
//   let num = 1n, den = 1n;
//   for (let i = 0n; i < k; i++) {
//     num = (num * (n - i)) % MOD;
//     den = (den * (i + 1n)) % MOD;
//   }
//   return (num * modInverse(den, MOD)) % MOD;
// }

// function solution(A, B) {
//   A = BigInt(A);
//   B = BigInt(B);

  // let result = 0n;
  // const diff = B - 1n;
  // for (let k = 0n; ; k++) {
  //   const n = A - k * diff;
  //   if (n <= 0n) break;
  //    result = (result + nCk(n, k)) % MOD;
  // }

  // return Number(result);
// }

// Example usage
// console.log(solution(2, 2)); // Output: 2
// console.log(solution(4, 2)); // Output: 5



// let obj = {
//    a:{
//     b:undefined,
//    }
// }
// console.log(obj.a?.b?.d??"rahul") 

// var abc=12;
// if(function f(){}){
//   abc = abc+typeof f 
// }
// console.log(abc);


// function generatePyramid(inputeNumber){
//   //console.log(inputeNumber)
// for(let i=1; i<=inputeNumber; i++){
//    //console.log(inputeNumber - i);
//   let lineCountent = "";
//   for(let space = 1; space <= inputeNumber - i; space++){
//     lineCountent = lineCountent + "";
//   }
//   for(let count =1; count <= i; count++){
//     lineCountent = lineCountent + count;
//   }
// }
// console.log(lineCountent)
// }
// generatePyramid(5)
// function hello(){
//   console.log("rahull")
// }
// setTimeout(hello,4000);
// console.log("one");
// console.log("two");

// function countVowels(str){
//   const vowels = "aeiouAEIOU";
//   let count =0;
//   for(let i=0; i<str.length;i++){
//     if(vowels.includes(str[i])){
//       count++;
//     }
//   }
//   return count;
// };
// console.log(countVowels("rahul"))

//console.log([]==![]);

// function fn(){
//   return;
//   {name:'rahul'};
// }
// console.log(fn());

// function a(b){
//   return (c)=>{
//     return b+c;
//   }
// }
// console.log(a(2)(5))

// function findeLargestNum(arr){
//   let largest = arr[0];
//   for(let i=0; i < arr.length; i++){
//    if(arr[i] > largest){
//      largest = arr[i]
//    }
//   }
//    return largest;
// }
// console.log(findeLargestNum([3,7,2,9,5]))

// function findeMinimumNum(arr){
//   let smalest = arr[0];
//   for(let i=0; i < arr.length; i++){
//     if(arr[i]<smalest){
//       smalest = arr[i];
//     }
//   }
//   return smalest;
// }
// console.log(findeMinimumNum([2,2,3,4,5,6,6,]))

// function findeReverse(arr){
//   let revese = arr[0]
//   for(let i=0; i<= arr.length; i++){
//     //console.log(arr[i]);
    
//   }
// }
// findeReverse([1,2,3,4,5,5])


function moveZeroes(nums) {
    for (let i = 0; i < nums.length; i++) {
        if (nums[i] === 0) {
            nums.splice(i, 1);
            nums.push(0);
            i--;
        }
    }

    return nums;
}

console.log(moveZeroes([1,2,0,1,0,1]));