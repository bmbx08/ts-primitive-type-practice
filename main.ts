// type 선언은 소문자로 해야된다
// string
// number //정수, 소수, 음수 모두 가능
// boolean
// null
// undefined
// ----------
// symbol //절대 변경하면 안되는 값
// bigint  

//변수 뒤에 타입을 선언 안해줘도 대입하는 데이터 타입을 자동추론한다.
let a:number = 3
a=4

let b:null = null
let c:undefined = undefined
//null과 undefined는 둘 다 값이 없는 상태지만, null은 의도적으로 값이 없는 상태, undefined는 현재 값이 없지만, 미래에 값이 부여될 수 있는 상태이다.

function double(n:number){ //변수 옆은 변수 타입 형식 지정, ()옆은 return 변수 타입 형식 지정(return값이 없으면 :쓰지 말것)
    let c = n*2
}

console.log(double(3));