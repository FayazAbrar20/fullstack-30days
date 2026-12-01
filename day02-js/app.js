function isEven(a){
    if(a%2===0) return true;
    else return false;
}

console.log(isEven(4))
console.log(isEven(7))


function sumArray(nums){
    total = 0
    for(let i=0;i<nums.length;i++){
        total+=nums[i];
        

    }
    return total
}
console.log(sumArray([1, 2, 3, 4]));
console.log(sumArray([]));


function findMax(nums){
    let max = nums[0]
    for(let i=0;i<nums.length;i++){
        if(nums[i]>max){
            max = nums[i]
            }
        
        

    }
    return max
}

console.log(findMax([3, 9, 2, 7]));
console.log(findMax([-5, -2, -9]));


function reverseString(str){
    let f = ""
    for(let i=str.length-1;i>=0;i--){
        f += str[i]
    }
    return f
}
console.log(reverseString("hello"));
console.log(reverseString("Fayaz"));


function countVowels(str){
    let count = 0
    str = str.toLowerCase()
    for(const ch of str){
        if("aeiou".includes(ch)){
            count++
        }
    }
    return count

}

console.log(countVowels("javascript"));
console.log(countVowels("FAYAZ"));



let nums = [1, 2, 3];
const doubled = nums.map((n) => n * 2);
console.log(doubled);


let nums1 = [1, 2, 3, 4];
const evens = nums1.filter((n) => n % 2 === 0);
console.log(evens);

nums.push(3);
console.log(nums)

nums.pop(2)
console.log(nums)

let n4 = [10, 20, 30, 40,59,22];
n4.splice(1, 1,15,25);
console.log(n4);