//1.
var userName = "이름";
var userAge = 25;
var isAdmin = true;
userName = "Alice";
userAge = 25;
isAdmin = true;
//2.
var productName = "수박";
var productPrice = 12000;
var isAvailable = false;
console.log("\uC0C1\uD488\uBA85: ".concat(productName, ", \uAC00\uACA9: ").concat(productPrice, ", \uC7AC\uACE0 \uC5EC\uBD80: ").concat(isAvailable));
//3.
function addNumbers(a, b) {
    return a + b;
}
console.log(addNumbers(5, 3));
//4.
function stringifyValue(value) {
    if (value === null || value === undefined) {
        return "값이 없습니다";
    }
    return value;
}
console.log(stringifyValue("Hello")); // "Hello"
console.log(stringifyValue(null)); // "값이 없습니다"
console.log(stringifyValue(undefined)); // "값이 없습니다"
//5.
function compareValues(a, b) {
    if (a === b) {
        return "엄격한 동등성";
    }
    else if (a == b) {
        return "느슨한 동등성";
    }
    else {
        return "동등하지 않음";
    }
}
console.log(compareValues(5, "5")); // 느슨한 동등성
console.log(compareValues(null, undefined)); // 느슨한 동등성
console.log(compareValues(false, 0)); // 느슨한 동등성
console.log(compareValues(NaN, NaN)); // 동등하지 않음
console.log(compareValues(42, 42)); // 엄격한 동등성
//6.
function isPrimitive(value) {
    return value === null || value !== Object(value);
    // if(typeof(value)==="string"||typeof(value)==="number"||typeof(value)==="boolean"||value===undefined||value===null){
    //     return true;
    // }else{
    //     return false;
    // }
    // 여기에 구현
}
console.log(isPrimitive("Hello")); // true
console.log(isPrimitive(42)); // true
console.log(isPrimitive(false)); // true
console.log(isPrimitive(null)); // true
console.log(isPrimitive(undefined)); // true
console.log(isPrimitive({})); // false
console.log(isPrimitive([])); // false
