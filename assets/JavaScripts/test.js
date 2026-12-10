// テスト用の変数や場所を受け取る
let isTest = sessionStorage.getItem("isTest") === "true";
const test = document.querySelectorAll(".test");

test.forEach((element) => {
    element.style.display = isTest ? "" : "none"; // テスト用の場所をテスト時に表示する
});
