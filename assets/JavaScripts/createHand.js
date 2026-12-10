// 変数の定義
const handNum = parseInt(sessionStorage.getItem("handNum")); // 手牌の数を取得
const handKinds = JSON.parse(sessionStorage.getItem("handKinds") || "[]"); // 牌種を取得
let yama = []; // 山牌の配列

const manzu = [
    {id:11, name:"man1", img:"../../resources/image/haiga-m/man1.gif"}, 
    {id:12, name:"man2", img:"../../resources/image/haiga-m/man2.gif"}, 
    {id:13, name:"man3", img:"../../resources/image/haiga-m/man3.gif"}, 
    {id:14, name:"man4", img:"../../resources/image/haiga-m/man4.gif"}, 
    {id:15, name:"man5", img:"../../resources/image/haiga-m/man5.gif"}, 
    {id:16, name:"man6", img:"../../resources/image/haiga-m/man6.gif"}, 
    {id:17, name:"man7", img:"../../resources/image/haiga-m/man7.gif"}, 
    {id:18, name:"man8", img:"../../resources/image/haiga-m/man8.gif"}, 
    {id:19, name:"man9", img:"../../resources/image/haiga-m/man9.gif"}
];

const pinzu = [
    {id:21, name:"pin1", img:"../../resources/image/haiga-m/pin1.gif"}, 
    {id:22, name:"pin2", img:"../../resources/image/haiga-m/pin2.gif"}, 
    {id:23, name:"pin3", img:"../../resources/image/haiga-m/pin3.gif"}, 
    {id:24, name:"pin4", img:"../../resources/image/haiga-m/pin4.gif"}, 
    {id:25, name:"pin5", img:"../../resources/image/haiga-m/pin5.gif"}, 
    {id:26, name:"pin6", img:"../../resources/image/haiga-m/pin6.gif"}, 
    {id:27, name:"pin7", img:"../../resources/image/haiga-m/pin7.gif"}, 
    {id:28, name:"pin8", img:"../../resources/image/haiga-m/pin8.gif"}, 
    {id:29, name:"pin9", img:"../../resources/image/haiga-m/pin9.gif"}
];
const souzu = [
    {id:31, name:"sou1", img:"../../resources/image/haiga-m/sou1.gif"}, 
    {id:32, name:"sou2", img:"../../resources/image/haiga-m/sou2.gif"}, 
    {id:33, name:"sou3", img:"../../resources/image/haiga-m/sou3.gif"}, 
    {id:34, name:"sou4", img:"../../resources/image/haiga-m/sou4.gif"}, 
    {id:35, name:"sou5", img:"../../resources/image/haiga-m/sou5.gif"}, 
    {id:36, name:"sou6", img:"../../resources/image/haiga-m/sou6.gif"}, 
    {id:37, name:"sou7", img:"../../resources/image/haiga-m/sou7.gif"}, 
    {id:38, name:"sou8", img:"../../resources/image/haiga-m/sou8.gif"}, 
    {id:39, name:"sou9", img:"../../resources/image/haiga-m/sou9.gif"}
];
const jihai = [
    {id:41, name:"ton", img:"../../resources/image/haiga-m/ji1-ton.gif"}, 
    {id:42, name:"nan", img:"../../resources/image/haiga-m/ji2-nan.gif"}, 
    {id:43, name:"sha", img:"../../resources/image/haiga-m/ji3-sha.gif"}, 
    {id:44, name:"pei", img:"../../resources/image/haiga-m/ji4-pei.gif"}, 
    {id:45, name:"haku", img:"../../resources/image/haiga-m/ji5-haku.gif"}, 
    {id:46, name:"katsu", img:"../../resources/image/haiga-m/ji6-hatsu.gif"}, 
    {id:47, name:"chun", img:"../../resources/image/haiga-m/ji7-chun.gif"}
];
const aka = [
    {id:12, name:"R-man5", img:"../../resources/image/haiga-m/man-aka5.gif"},
    {id:21, name:"R-pin5", img:"../../resources/image/haiga-m/pin-aka5.gif"},
    {id:33, name:"R-sou5", img:"../../resources/image/haiga-m/sou-aka5.gif"}
]

// 牌種の配列を保存する
sessionStorage.setItem("manzu", JSON.stringify(manzu));
sessionStorage.setItem("pinzu", JSON.stringify(pinzu));
sessionStorage.setItem("souzu", JSON.stringify(souzu));
sessionStorage.setItem("jihai", JSON.stringify(jihai));
sessionStorage.setItem("aka", JSON.stringify(aka));

const kinds = { //牌種の配列と対応
    m : manzu,
    p : pinzu,
    s : souzu,
    j : jihai,
}; 

let allHands = [ // 4人の手牌の配列
    {name: "player1", wind: null, hand: [], discarded: []},
    {name: "player2", wind: null, hand: [], discarded: []},
    {name: "player3", wind: null, hand: [], discarded: []},
    {name: "player4", wind: null, hand: [], discarded: []}
]

// 他のファイルから変数を受け取る
sessionStorage.setItem("handNum", handNum); // 手牌数
sessionStorage.setItem("handKinds", JSON.stringify(handKinds)); // 牌種

// 受け取った変数を確認する
console.log("受け取った手牌数:", sessionStorage.getItem("handNum"));
console.log("受け取った牌種:", sessionStorage.getItem("handKinds"));
console.log("handKindsの中身:", handKinds);
console.log("handKinds[0]:", handKinds[0]);
console.log("データ型:", typeof handKinds[0]);

// 山を作る関数
function createYama(){
    let usePai = []; //使用する牌の配列
    let yamaNum = 0; //山の数
    // 使うだけの牌をusePaiに入れる
    for (let i = 0; i < handKinds.length; i++) { //選択された牌種の数だけ繰り返す
        for (let j = 0; j < kinds[handKinds[i]].length; j++) { //選択された牌種の中の牌の数だけ繰り返す
            for (let k = 0; k < 4; k++) { //同じ牌を4枚ずつ作る
                usePai.push(kinds[handKinds[i]][j]); //usePaiに追加
                yamaNum++; //山の数を増やす
            }
        } 
    }
    console.log("今回使う牌:", usePai); //使う牌の種類
    
    // ランダムにyamaを作る
    while (usePai.length > 0) {
        const n = Math.floor(Math.random() * yamaNum); //0からyamaNum-1までのランダムな整数を生成
        yama.push(usePai[n]); //yamaに追加
        usePai.splice(n, 1); //usePaiから削除
        yamaNum--; //山の数を減らす
    }
    console.log("山牌:", yama); //山牌の種類
    sessionStorage.setItem("yama", JSON.stringify(yama)); //山牌を保存
    sessionStorage.setItem("yamaNum", yamaNum); //山の数を保存
}

// 手牌を作る関数
function createHand() {
    let useYama = yama.slice(); //山牌のコピーを作る
    for (let i = 0; i < handNum; i++) { //手牌の数だけ繰り返す
        for (let j = 0; j < 4; j++) { // 四人に分ける
            allHands[j].hand.push(useYama[0]); //山の先頭の牌を手牌に追加
            useYama.shift(); //山から牌を削除
        }
    }
    console.log("全員の手牌:", allHands); //全員の手牌を表示
    sessionStorage.setItem("allHands", JSON.stringify(allHands)); //全員の手牌を保存
    sessionStorage.setItem("useYama", JSON.stringify(useYama)); //残りの山牌を保存
}

// 手牌を表示する関数
function displayHand() {
    for (let i = 0; i < 4; i++) { // 4人分の手牌を表示する
        const DisplayHand = document.querySelector(`#player${i + 1}Hand`); //手牌を表示する場所を取得
        DisplayHand.innerHTML = ""; //手牌を表示する場所を空にする
        const playerHand = allHands[i].hand; //プレイヤーの手牌を取得
        playerHand.sort((a, b) => a.id - b.id);
        playerHand.forEach((pai) => {
            const paiImg = document.createElement("img");
            paiImg.src = pai.img;
            DisplayHand.appendChild(paiImg);
        });
    }
};

createYama(); //山を作る
createHand(); //手牌を作る
displayHand(); //手牌を表示する