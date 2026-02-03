let bookList = [];

let quantity = parseInt(prompt("Bạn muốn trả bao nhiêu cuốn sách?"));

for (let i = 0; i < quantity; i++) {
    let bookName = prompt("Nhập tên cuốn sách thứ " + (i + 1) + ":");
    bookList.push(bookName);
}

console.log("Tổng số sách đã được trả: " + quantity);

console.log("Danh sách sách đã trả:");
for (let i = 0; i < bookList.length; i++) {
    console.log((i + 1) + ". " + bookList[i]);
}
