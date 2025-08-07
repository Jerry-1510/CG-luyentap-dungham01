function alertMessage() {
  alert("Xin chào");
}
alertMessage();

function increaseNumber(n) {
  return n + 1;
}
let input2 = parseInt(prompt("Nhập vào một số:"));
let result2 = increaseNumber(input2);
alert("Giá trị sau khi tăng: " + result2);

function compareNumbers(a, b) {
  if (a > b) {
    alert("Tham số thứ nhất lớn hơn tham số thứ hai.");
  } else {
    return a + b;
  }
}
let a = parseInt(prompt("Nhập số a:"));
let b = parseInt(prompt("Nhập số b:"));
let result3 = compareNumbers(a, b);
if (result3 !== undefined) {
  alert("Tổng hai số là: " + result3);
}

function addNumbers() {
  let firstNum = 4;
  let secondNum = 8;
  let result = firstNum + secondNum;
  return result;
}
let result = 0;
alert("Trước khi gọi hàm: result = " + result);
result = addNumbers();
alert("Sau khi gọi hàm: result = " + result);

let stars = [
  "Polaris",
  "Aldebaran",
  "Deneb",
  "Vega",
  "Altair",
  "Dubhe",
  "Regulus",
];
let constellations = [
  "Ursa Minor",
  "Taurus",
  "Cygnus",
  "Lyra",
  "Aquila",
  "Ursa Major",
  "Leo",
];

function findConstellation(starName) {
  for (let i = 0; i < stars.length; i++) {
    if (stars[i].toLowerCase() === starName.toLowerCase()) {
      return constellations[i];
    }
  }
  return null;
}

let userInput = prompt("Nhập tên ngôi sao:");
let result5 = findConstellation(userInput);

if (result5) {
  alert("Chòm sao tương ứng: " + result5);
} else {
  alert("Không tìm thấy ngôi sao này.");
}
