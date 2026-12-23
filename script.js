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

//何文字目まで打ったかその数字を記録する変数に初期値として0を代入
let present_char = 0;

//何文字目まで打ったのかを記録する変数に、お題の1文字目を代入
let present_key = target_roma[present_char];

//キーを受け取る
document.addEventListener("keydown", (event) => {
    const pushed_key = event.key;
    const result = judge(pushed_key, present_key);

    //resultの結果次第で、コンソールに表示する内容を変える
    if(result === true) {
        present_key = target_roma[++present_char];
        console.log("正解");
    } else if(result === false) {
        console.log("ミス");
    }
});

//判定する関数を定義
function judge(PushedKey, PresentKey) {
    if(PushedKey === PresentKey) {
        return true;
    } else {
        return false;
    }
}