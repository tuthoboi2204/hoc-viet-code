// khai báo ô nhập liệu
let input = document . querySelector ('.username');

// khai báo nút bấm để kích hoạt
let btn = document . querySelector ('.btn');

// khai báo văn bản thông báo
let result = document . querySelector ('.result');

// khai báo hàm (ở đây không có)

// lắng nghe sự kiện
btn . addEventListener ('click', function () {

    // lưu tên người dùng nhập
    let name = input.value;

    // sửa dòng thông báo thành lời chào, tên người dùng
    result . innerHTML = "Xin chào, " + name + "!"

});

