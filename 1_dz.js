const array=[]
while (true) {
    let info=prompt("Kamandalar orqali malmot yozing")
    let arr=info.split(" ")

    if (info =="stop"){
        break
    }
    if (arr[0]=="add,"){
        array.push(arr[1])
    }else if (arr[0]=="del,"){
        let i=array.indexOf(arr[1])
        array.splice(i,1)
    }
console.log(array);
}