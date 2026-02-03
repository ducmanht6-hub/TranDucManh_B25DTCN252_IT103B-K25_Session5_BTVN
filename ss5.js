let books = ["Nha Gia Kim", "Dac Nhan Tam", "Tuan Lam Viec 4 Gio"];

while (true) {
  let choice = prompt(
`--- QUẢN LÝ THƯ VIỆN 4.0 ---

1. Xem danh sách
2. Nhập sách mới
3. Mượn sách (Xóa)
4. Cập nhật tên sách
5. Sắp xếp A - Z
0. Thoát

Nhập lựa chọn của bạn:`
  );

  if (choice === null || choice === "0") {
    alert("Thoát chương trình!");
    break;
  }

  switch (choice) {
    case "1":
      showBooks();
      break;
    case "2":
      addBook();
      break;
    case "3":
      borrowBook();
      break;
    case "4":
      updateBook();
      break;
    case "5":
      sortBooks();
      break;
    default:
      alert("Lựa chọn không hợp lệ!");
  }
}

// ===== FUNCTIONS =====

function showBooks() {
  let output = `=> Danh sách hiện tại (${books.length} cuốn):\n\n`;
  for (let i = 0; i < books.length; i++) {
    output += `${i + 1}. ${books[i]}\n`;
  }
  alert(output);
}

function addBook() {
  let newBook = prompt("Nhập tên sách mới:");
  if (newBook) {
    books.push(newBook);
    alert("Đã thêm thành công!");
  }
}

function borrowBook() {
  let name = prompt("Nhập tên sách muốn mượn:");
  let index = books.indexOf(name);

  if (index === -1) {
    alert(`=> Lỗi: Không tìm thấy sách ${name}!`);
  } else {
    books.splice(index, 1);
    alert(`=> Đã cho mượn cuốn '${name}'.`);
  }
}

function updateBook() {
  let oldName = prompt("Nhập tên sách cần sửa:");
  let index = books.indexOf(oldName);

  if (index === -1) {
    alert("Không tìm thấy sách cần sửa!");
    return;
  }

  let newName = prompt("Nhập tên sách mới:");
  if (newName) {
    books[index] = newName;
    alert("Cập nhật sách thành công!");
  }
}

function sortBooks() {
  books.sort();
  let output = "=> Danh sách sau khi sắp xếp:\n\n";
  for (let i = 0; i < books.length; i++) {
    output += `${i + 1}. ${books[i]}\n`;
  }
  alert(output);
}
