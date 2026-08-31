function removeDublicate(nums){
    let k = 0;
    for(let i=0; i<nums.length; i++){
        if(nums[i] !== nums[i-1]){
            nums[k] =nums[i];
            k++;
        }
    }
    return nums.slice(0,k)
}
console.log(removeDublicate([1,1,1,2,2,2,3,3,34]))