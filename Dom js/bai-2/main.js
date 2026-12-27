// slide-track phụ trách chuyển động
// tổng 3 slide, mỗi một slide sẽ chuyển động theo hướng bên trái
// khi chạy xong slide thứ 3 thì nó phải tự quay về slide thứ nhất

// khai báo slide-track
const track = document . querySelector ('.slide-track');

// khai báo tổng slide
const totalSlide = document . querySelectorAll ('.slide').length;

// khai báo slide ban đầu là 0
let currentSlide = 0;

// slide tự chạy sau mỗi 4 giây
setInterval (function() {

    // tăng chỉ số
    currentSlide++;

    // sau đó, kiểm tra điều kiện
    if (currentSlide >= totalSlide) {
        currentSlide = 0;
    }

    // cập nhật vị trí
    // mỗi slide rộng 600px, xem lại trong css
    track.style.transform = "translateX(-" + currentSlide * 600 + "px)";

}, 2000);
