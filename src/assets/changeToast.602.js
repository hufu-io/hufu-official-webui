//形参分别是: 提示内容,停留时间时间
function toast(text, time) {
  let toast = document.getElementById("toast");
  let toast_box = document.getElementsByClassName("toast_box")[0];
  toast.innerHTML = text;
  toast_box.style.animation = "show 1.5s";
  toast_box.style.display = "inline-block";
  toast_box.style.zIndex = "10000";
  setTimeout(function () {
    toast_box.style.animation = "hide 1.5s";
    setTimeout(function () {
      toast_box.style.display = "none";
    }, 1400);
  }, time);
}

//调用
function correct(str) {
  toast(str, 2000);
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

function copyUrl(str = "Copy successful") {
  var text = "https://www.aplink.app";
  if (typeof document.execCommand !== "function") {
    alert("复制失败，请长按复制");
    return;
  }
  var dom = document.createElement("textarea");
  dom.value = text;
  dom.setAttribute("style", "display: block;width: 1px;height: 1px;");
  document.body.appendChild(dom);
  dom.select();
  var result = document.execCommand("copy");
  document.body.removeChild(dom);
  if (result) {
    correct(str);
    return;
  }
  if (typeof document.createRange !== "function") {
    alert("复制失败，请长按复制");
    return;
  }
  var range = document.createRange();
  var div = document.createElement("div");
  div.innerHTML = text;
  div.setAttribute("style", "height: 1px;fontSize: 1px;overflow: hidden;");
  document.body.appendChild(div);
  range.selectNode(div);
  const selection = window.getSelection();
  if (selection.rangeCount > 0) {
    selection.removeAllRanges();
  }
  selection.addRange(range);
  document.execCommand("copy");
  correct(str);
}

function iKnow(str) {
  const nodeDisplay = document.querySelector(str).style.display;
  document.body.classList.remove("no-roll");
  if (nodeDisplay === "none") {
    document.querySelector(str).style.display = "block";
    document.body.classList.add("no-roll");
  } else {
    document.querySelector(str).style.display = "none";
  }
  document.querySelector(".h5-content").style.display = "none";
  document.querySelector(".h5-btn").style.backgroundImage = "url('./assets/close-btn.svg')";
}

function isH5(str) {
  document.body.classList.remove("no-roll");
  document.querySelector(".h5-btn").style.backgroundImage = "";
  const nodeDisplay = document.querySelector(str).style.display;
  if (nodeDisplay === "none") {
    document.querySelector(str).style.display = "block";
    document.querySelector(".h5-btn").style.backgroundImage = "url('./assets/open-btn.svg')";
    document.body.classList.add("no-roll");
  } else {
    document.querySelector(str).style.display = "none";
    document.querySelector(".h5-btn").style.backgroundImage = "url('./assets/close-btn.svg')";
  }
}
