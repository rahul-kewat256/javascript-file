// class Queue{
//     constructor(){
//         this.items=[];
//     }
//     enqueue(element){
//         this.items.push(element);
//     }
//     dequeue(){
//         if(this.isEmpty()){
//             return "queue is empty";
//         }
//         return this.items.shift()
//     }

//     front() {
//         return this.isEmpty() ? "Queue is empty" : this.items[0];
//     }
//     isEmpty(){
//         return this
//     }
// }
// const q = new Queue();
// q.enqueue(10);
// q.enqueue(20);
// q.enqueue(30);
// q.enqueue(40);
// console.log(q.front());
// console.log(q.dequeue())
// class Queue {
//   constructor() {
//     this.items = [];
//   }

//   enqueue(element) {
//     this.items.push(element);
//   }

//   dequeue() {
//     if (this.isEmpty()) {
//       return "Queue is empty";
//     }
//     return this.items.shift();
//   }

//   front() {
//     return this.isEmpty() ? "Queue is empty" : this.items[0];
//   }

//   isEmpty() {
//     return this.items.length === 0;
//   }

//   size() {
//     return this.items.length;
//   }
// }

// const q = new Queue();
// q.enqueue(1);
// q.dequeue(2);
// q.enqueue(3);
// console.log(q.front());   // 10
// console.log(q.enqueue()); // 10
// console.log(q.size());    // 2


// function reverseQueue(queue){
//     let stack = [];
//     while(queue.length > 0){
//         stack.push(queue.shift());
//     }
//     while(stack.length > 0){
//         queue.push(stack.pop());
//     }
//     return queue;   
// }
// let q=[1,2,3,455]
// console.log(reverseQueue(q));

function maxSubarraySum(arr){
    let maxSoFar = arr[0];
    let currentMax = arr[0];
    for(let i=1; i<arr.length; i++){
        currentMax = Math.max(arr[i],currentMax+arr[i]);
        maxSoFar = Math.max(maxSoFar,currentMax);
    }
    return maxSoFar;
}
const nums=[-1,-3,4,5,-1];
console.log(maxSubarraySum(nums))


