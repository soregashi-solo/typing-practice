//お題を日本語とローマ字で用意
const target_jp = "お腹すいた";
const target_roma = "onakasuita";

//お題を画面に表示
//日本語をHTMLに表示
const html_target_jp = document.querySelector("#target_jp");
html_target_jp.textContent = target_jp;

//ローマ字をHTMLに表示
const html_target_roma = document.querySelector("#target_roma");
html_target_roma.textContent = target_roma;

//キーを受け取る
document.addEventListener("keydown", (event) => {
    const pushed_key = event.key;
    console.log(pushed_key);
});