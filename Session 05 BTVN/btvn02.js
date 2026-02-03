let lateBorrow = [];

let quantity = parseInt(prompt("Hôm nay có bao nhiêu cuốn sách bị trả muộn?"));

for (let i = 0; i < quantity; i++) {
  let tenSach = prompt("Nhập tên cuốn sách bị trả muộn thứ " + (i + 1) + ":");
  lateBorrow.push(tenSach);
}

console.log("Tổng số sách bị trả muộn: " + quantity);

console.log("Danh sách sách bị trả muộn:");
for (let i = 0; i < lateBorrow.length; i++) {
  console.log(i + 1 + ". " + lateBorrow[i]);
}

let count = 0;
for (let i = 0; i < lateBorrow.length; i++) {
  if (lateBorrow[i].length > 20) {
    count++;
  }
}

console.log("Số lượng sách có tên dài hơn 20 ký tự: " + count);
