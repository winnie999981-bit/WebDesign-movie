// 找到所有轮播图里的图片
let slides = document.querySelectorAll(".slideshow img");

// 当前显示的图片索引（从第0张开始）
let current = 0;

// 切换到下一张的函数
function showNext() {
  // 1. 把当前的图片隐藏（去掉active类）
  slides[current].classList.remove("active");

  // 2. 计算下一张图片的索引
  current = (current + 1) % slides.length;

  // 3. 把下一张图片显示出来（加上active类）
  slides[current].classList.add("active");
}

// 每隔3秒自动执行一次 showNext
setInterval(showNext, 3000);