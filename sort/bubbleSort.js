// initialize a arr with length of 10 and random interge number.
const arr = Array.from({length:10},()=>
{
    return Math.floor(Math.random()*100)+1
}
)

// print the arr before sorted.
for(const item of arr){
    console.log(item)
}

// bubble sort.
for(let i = arr.length-1;i>=0;i--){
    let swapped = true
    for(let j = 0;j<i;j++){
        if(arr[j]>arr[j+1]){
            // swap.
            [arr[j],arr[j+1]]=[arr[j+1],arr[j]]
            swapped = false
        }
    }
    if(swapped){
        break
    }
}

// print the arr after sorted.
console.log("after sorted.")
for(const item of arr){
    console.log(item)
}
