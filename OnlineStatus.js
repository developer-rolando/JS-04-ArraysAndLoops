 const userList = ['mockIng99', 'J0eyPunch', 'glassedFer'];
//const userList = ['mockIng99', 'J0eyPunch'];
 //const userList = ['mockIng99'];
// const userList = [];


let online = ``;

if(userList.length > 2){
    online = `${userList[0]}, ${userList[1]} and ${userList.length - 2} more online`;
}else if(userList.length > 1 && userList.length < 3){
    online = `${userList[0]} and ${userList[1]} online`;
}else if(userList.length == 1){
    online = `${userList[0]} online`;
}
else{
    online = `Online -> 0`;
}

console.log(online);