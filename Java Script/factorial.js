function factorial(n){
if(n==0||n==1){
    return 1;
}else{
    let mul = 1;
    for (let i=1;i<=n;i++){
        mul*=i
    }
    return mul;

}
}


function Checking(n){
    for(let i = 0;i<=n;i++){
    if (i%2==0){
        console.log(i);
    }
}
}

console.log(factorial(5));
Checking(10);