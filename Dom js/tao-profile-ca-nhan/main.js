// khai báo nút đổi giao diện
const button = document.querySelector ('button');
const body = document.body;

// xây chức năng hoán đổi giao diện
button.addEventListener ('click', function() {

    body.classList.toggle ('dark-mode');

}

)
