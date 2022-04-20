var u = navigator.userAgent;
var domObj = {};
["google-paly-btn", "android-btn", "tip", "ios-btn"].map((key) => (domObj[key] = document.querySelectorAll(`.${key}`)));
if (u.indexOf("iPhone") !== -1) {
  ["ios-btn"].map((key) => {
    domObj[key].forEach((item) => {
      item.style.display = "block";
    });
  });
  ["google-paly-btn", "android-btn", "tip"].map((key) => {
    domObj[key].forEach((item) => {
      item.style.display = "none";
    });
  });
} else if (u.indexOf("Android") !== -1) {
  ["ios-btn"].map((key) => {
    domObj[key].forEach((item) => {
      item.style.display = "none";
    });
  });
  ["google-paly-btn", "android-btn", "tip"].map((key) => {
    domObj[key].forEach((item) => {
      item.style.display = "block";
    });
  });
} else {
  ["google-paly-btn", "android-btn", "ios-btn", "tip"].map((key) => {
    domObj[key].forEach((item) => {
      item.style.display = "block";
    });
  });
}

document.querySelector(".activity-tip").style.display = "none";
document.querySelector(".pc-nav").style.display = "none";
document.querySelector(".h5-nav").style.display = "none";
document.querySelector(".h5-content").style.display = "none";

if (/Android|webOS|iPhone|iPod|BlackBerry/i.test(navigator.userAgent)) {
  document.querySelector(".h5-nav").style.display = "block";
} else {
  console.log(11);
  document.querySelector(".pc-nav").style.display = "block";
}
