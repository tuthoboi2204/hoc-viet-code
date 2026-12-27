// khai báo nút bấm để kích hoạt hành động
const button = document.querySelector ('button');

// lắng nghe sự kiện click 
button.addEventListener ('click', function () {
    
    document.body.classList.toggle('dark-mode');

    if (document.body.classList.contains('dark-mode')) {
        button.textContent = "Chuyển sang chế độ sáng";
        } else {
            button.textContent = "Chuyển sang chế độ tối";
        }

})
