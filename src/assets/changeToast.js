//形参分别是: 提示内容,停留时间时间
function toast(text, time) {
  let toast = document.getElementById("toast");
  let toast_box = document.getElementsByClassName("toast_box")[0];
  toast.innerHTML = text;
  toast_box.style.animation = "show 1.5s";
  toast_box.style.display = "inline-block";
  setTimeout(function () {
    toast_box.style.animation = "hide 1.5s";
    setTimeout(function () {
      toast_box.style.display = "none";
    }, 1400);
  }, time);
}

//调用
function correct(str) {
  toast(str, 5000);
}

function warning() {
  toast("异常提醒", 3000);
}

function error() {
  toast("报错", 3000);
}

function changeLanguage(language, page) {
  window.localStorage.APlinkLanguage = language || window.navigator.language;
  console.log(window.localStorage.APlinkLanguage);
  window.location = page;
}
