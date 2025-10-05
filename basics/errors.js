function divide(a, b){
    if(b == 0){
        throw new Error("dividing by 0")
    }
    return a/b
}


function checkUserLen(username){
    if (username.length < 3){
        throw new Error("Username less than 3 chars")
    }
    return username.length >= 3
}


try {
    console.log(divide(1, 1))
    //console.log(divide(1, 0))

    console.log(checkUserLen("alice"))
    console.log(checkUserLen("al"))
} catch (error) {
    console.log("Error:", error.message)
} finally {
    console.log("Clean up complete")
}
