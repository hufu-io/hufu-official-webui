var u = navigator.userAgent;
var domObj = {};
["google-paly-btn", "android-btn", "ios-btn"].map((key) => (domObj[key] = document.querySelectorAll(`.${key}`)));
console.log(document.querySelectorAll(`.${"android-btn"}`));
if (u.indexOf("iPhone") !== -1) {
  ["ios-btn"].map((key) => {
    domObj[key].forEach((item) => {
      item.style.display = "block";
    });
  });
  ["google-paly-btn", "android-btn"].map((key) => {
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
  ["google-paly-btn", "android-btn"].map((key) => {
    domObj[key].forEach((item) => {
      item.style.display = "block";
    });
  });
} else {
  ["google-paly-btn", "android-btn", "ios-btn"].map((key) => {
    domObj[key].forEach((item) => {
      item.style.display = "block";
    });
  });
}
