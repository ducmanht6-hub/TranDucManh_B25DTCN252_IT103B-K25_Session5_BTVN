let booksId = [];
let booksName = [];
let bookStatus = [];

function getStatus(choice) {
  if (choice === 1) return "Hỏng nhẹ";
  if (choice === 2) return "Hỏng nặng";
  if (choice === 3) return "Cần sửa gấp";
  if (choice === 4) return "Đã sửa xong";
  if (choice === 5) return "Loại bỏ";
  return "";
}

let n = parseInt(
  prompt("Có bao nhiêu cuốn sách cần kiểm tra tình trạng hôm nay?"),
);

for (let i = 0; i < n; i++) {
  let id;
  do {
    id = prompt("Nhập mã sách thứ " + (i + 1) + ":");
  } while (id === "");

  let name;
  do {
    name = prompt("Nhập tên sách thứ " + (i + 1) + ":");
  } while (name === "");

  let statusChoice;
  do {
    statusChoice = parseInt(
      prompt(
        "Nhập tình trạng ban đầu (1-3):\n" +
          "1. Hỏng nhẹ\n" +
          "2. Hỏng nặng\n" +
          "3. Cần sửa gấp",
      ),
    );
  } while (statusChoice < 1 || statusChoice > 3);
  booksId.push(id);
  booksName.push(name);
  bookStatus.push(getStatus(statusChoice));
}

function printList() {
  console.log("\nDanh sách hiện tại (" + booksId.length + " cuốn):");
  for (let i = 0; i < booksId.length; i++) {
    console.log(
      i + 1 + ". " + booksId[i] + " - " + booksName[i] + " - " + bookStatus[i],
    );
  }
}

printList();

while (true) {
  let choice = parseInt(
    prompt(
      "Bạn muốn làm gì?\n" +
        "1. Sửa tình trạng sách\n" +
        "2. Loại bỏ (xóa) sách\n" +
        "0. Kết thúc và in báo cáo",
    ),
  );

  if (choice === 0) {
    break;
  }

  if (choice === 1) {
    let idEdit = prompt("Nhập mã sách cần sửa:");
    let found = -1;

    for (let i = 0; i < booksId.length; i++) {
      if (booksId[i] === idEdit) {
        found = i;
        break;
      }
    }

    if (found === -1) {
      alert("Không tìm thấy mã sách!");
    } else {
      let newStatus;
      do {
        newStatus = parseInt(
          prompt(
            "Chọn tình trạng mới (1-5):\n" +
              "1. Hỏng nhẹ\n" +
              "2. Hỏng nặng\n" +
              "3. Cần sửa gấp\n" +
              "4. Đã sửa xong\n" +
              "5. Loại bỏ",
          ),
        );
      } while (newStatus < 1 || newStatus > 5);

      bookStatus[found] = getStatus(newStatus);
      printList();
    }
  }

  if (choice === 2) {
    let idDelete = prompt("Nhập mã sách cần xóa:");
    let index = -1;

    for (let i = 0; i < booksId.length; i++) {
      if (booksId[i] === idDelete) {
        index = i;
        break;
      }
    }

    if (index === -1) {
      alert("Không tìm thấy mã sách!");
    } else {
      booksId.splice(index, 1);
      booksName.splice(index, 1);
      bookStatus.splice(index, 1);
      printList();
    }
  }
}

let fixed = 0;
let remove = 0;

for (let i = 0; i < bookStatus.length; i++) {
  if (bookStatus[i] === "Đã sửa xong") fixed++;
  if (bookStatus[i] === "Loại bỏ") remove++;
}

console.log("\n=== BÁO CÁO CUỐI ===");
console.log("Tổng số sách còn lại: " + booksId.length);
console.log("Số sách đã sửa xong: " + fixed);
console.log("Số sách loại bỏ: " + remove);

if (booksId.length > 0) {
  console.log("Danh sách sách còn lại:");
  printList();
} else {
  console.log("Không còn sách nào trong danh sách.");
}
