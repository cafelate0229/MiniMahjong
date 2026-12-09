// 変数の定義
const handNum = parseInt(sessionStorage.getItem("handNum")); // 手牌の数を取得
const handKinds = JSON.parse(sessionStorage.getItem("handKinds") || "[]"); // 牌種を取得
const handBoard = document.getElementById("hand"); // 手牌を表示する場所
let yama = []; // 山牌の配列

const manzu = [
    {name:"man1", img:"../../resources/image/haiga-m/man1.gif"}, 
    {name:"man2", img:"../../resources/image/haiga-m/man2.gif"}, 
    {name:"man3", img:"../../resources/image/heiga-m/man3.gif"}, 
    {name:"man4", img:"../../resources/image/heiga-m/man4.gif"}, 
    {name:"man5", img:"../../resources/image/heiga-m/man5.gif"}, 
    {name:"man6", img:"../../resources/image/heiga-m/man6.gif"}, 
    {name:"man7", img:"../../resources/image/heiga-m/man7.gif"}, 
    {name:"man8", img:"../../resources/image/heiga-m/man8.gif"}, 
    {name:"man9", img:"../../resources/image/heiga-m/man9.gif"}
];

const pinzu = [
    {name:"pin1", img:"../../resources/image/heiga-m/pin1.gif"}, 
    {name:"pin2", img:"../../resources/image/heiga-m/pin2.gif"}, 
    {name:"pin3", img:"../../resources/image/heiga-m/pin3.gif"}, 
    {name:"pin4", img:"../../resources/image/heiga-m/pin4.gif"}, 
    {name:"pin5", img:"../../resources/image/heiga-m/pin5.gif"}, 
    {name:"pin6", img:"../../resources/image/heiga-m/pin6.gif"}, 
    {name:"pin7", img:"../../resources/image/heiga-m/pin7.gif"}, 
    {name:"pin8", img:"../../resources/image/heiga-m/pin8.gif"}, 
    {name:"pin9", img:"../../resources/image/heiga-m/pin9.gif"}
];
const souzu = [
    {name:"sou1", img:"../../resources/image/heiga-m/sou1.gif"}, 
    {name:"sou2", img:"../../resources/image/heiga-m/sou2.gif"}, 
    {name:"sou3", img:"../../resources/image/heiga-m/sou3.gif"}, 
    {name:"sou4", img:"../../resources/image/heiga-m/sou4.gif"}, 
    {name:"sou5", img:"../../resources/image/heiga-m/sou5.gif"}, 
    {name:"sou6", img:"../../resources/image/heiga-m/sou6.gif"}, 
    {name:"sou7", img:"../../resources/image/heiga-m/sou7.gif"}, 
    {name:"sou8", img:"../../resources/image/heiga-m/sou8.gif"}, 
    {name:"sou9", img:"../../resources/image/heiga-m/sou9.gif"}
];
const jihai = [
    {name:"ton", img:"../../resources/image/heiga-m/ji1-ton.gif"}, 
    {name:"nan", img:"../../resources/image/heiga-m/ji2-nan.gif"}, 
    {name:"sha", img:"../../resources/image/heiga-m/ji3-sha.gif"}, 
    {name:"pei", img:"../../resources/image/heiga-m/ji4-pei.gif"}, 
    {name:"haku", img:"../../resources/image/heiga-m/ji5-haku.gif"}, 
    {name:"katsu", img:"../../resources/image/heiga-m/ji6-hatsu.gif"}, 
    {name:"chun", img:"../../resources/image/heiga-m/ji7-chun.gif"}
];
const aka = [
    {name:"R-pin5", img:"../../resources/image/heiga-m/pin-aka5.gif"},
    {name:"R-man5", img:"../../resources/image/heiga-m/man-aka5.gif"},
    {name:"R-sou5", img:"../../resources/image/heiga-m/sou-aka5.gif"}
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
    {name:"player1", hand:[]},
    {name:"player2", hand:[]},
    {name:"player3", hand:[]},
    {name:"player4", hand:[]}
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
                usePai.push(kinds[handKinds[i]][j].name); //usePaiに追加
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
}

// 手牌を表示する関数
function displayHand() {
    const player1Hand = allHands[0].hand; //プレイヤー1の手牌を取得
    
}

createYama(); //山を作る
createHand(); //手牌を作る