//お題を日本語とローマ字で用意
const target_jp = "お腹すいた";
const target_roma = "onakasuita";

//お題を画面に表示
//日本語をHTMLに表示
const html_target_jp = document.querySelector("#target_jp");
html_target_jp.textContent = target_jp;

//ローマ字をHTMLに表示
const html_target_roma = document.querySelector("#target_roma");

//何文字目まで打ったかその数字を記録する変数に初期値として0を代入
let present_char = 0;

//何文字目まで打ったのかを記録する変数に、お題の1文字目を代入
let present_key = target_roma[present_char];

//ページを開いた直後は、お題のローマ字が全部「まだ打っていない部分」に表示されている
const unpushed_key = document.querySelector(".unpushed_key");
unpushed_key.textContent = target_roma;


//キーを受け取る
document.addEventListener("keydown", (event) => {
    const pushed_key = event.key;

    //入力された文字が1文字かどうかで、文字以外のキーが入力されたかを判定
    if(pushed_key.length !== 1) {
        return;
    }

    const result = judge(pushed_key, present_key);
    console.log(pushed_key);

    //resultの結果次第で、コンソールに表示する内容を変える
    if(result === true) {
        present_key = target_roma[++present_char];
        console.log("正解");

        //正しく打てた文字とまだ打っていない文字を別々に扱う
        //正しく打てた文字
        const html_pushed_key = document.querySelector(".pushed_key");

        //正しく打てた文字全てを格納する変数
        const correct_index_chars = target_roma.slice(0, present_char);

        //HTMLのpushed_keyクラスの中に、正しく打てたキーを移動させる
        html_pushed_key.textContent = correct_index_chars;

        //まだ打ってない文字
        const html_unpushed_key = document.querySelector(".unpushed_key");

        //まだ打ってない文字全てを格納する変数
        const uncorrect_index_chars = target_roma.slice(present_char);
        html_unpushed_key.textContent = uncorrect_index_chars;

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