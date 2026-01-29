
let arr = [1, 2, 3, 4, 5, 6, 7, 8, 9];

let evenCount = 0;
let oddCount = 0;

for (let i = 0; i < arr.length; i++) {
    if (arr[i] % 2 == 1)    //arr[i]%2==0
        {                   //{
                            //evencount++;}
                            //else{
                                //oddcount++;
                                //}
        oddCount++;
        } else
        {
        evenCount++;
       }
}

console.log("Even Count =", evenCount);
console.log("Odd Count =", oddCount);
