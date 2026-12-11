// 変数
let turn = 0; // 現在のターン
let playerTurn = null; // ターン中のプレイヤー
let afterDiscard = false; // 一個前の人が捨てたかどうか
let CPUstrength = sessionStorage.getItem("cpuStrength"); // CPUの強さ
const wind = ["東","南","西","北"]; // 風
//let allHands = [ // 4人の手牌の配列
//    {name: "player1", wind: null, hand: [], discarded: []},
//    {name: "player2", wind: null, hand: [], discarded: []},
//    {name: "player3", wind: null, hand: [], discarded: []},
//    {name: "player4", wind: null, hand: [], discarded: []}
//]


// 最初の起家を決める
function decideWind() {
    let n = Math.floor(Math.random() * 4); // 0から3までのランダムな整数を生成
    for(let i = 0; i < 4; i++){
        allHands[i].wind = wind[n]; // allHandsにそれぞれの風を登録
        console.log("player" + (i+1) + "の風:" + wind[n]);
        n = (n + 1) % 4;
        if (n === 1){
            playerTurn = allHands[i]; // 起家の設定
        }
    };
    sessionStorage.setItem("allHands", JSON.stringify(allHands));
    console.log("起家:" +  playerTurn.name);
};

decideWind();

// ターンを進める関数
function nextTurn() {
    
}

function CPUAction() {
        
//        for (let i = 1; i < 4; i++) {
//            if (CPUstrength === "0") {
//                ramdomNum = Math.floor(Math.random() * handNum); // CPUの手牌の中からランダムに牌を選ぶ
//                CPUdiscard = allHands[i].hand[ramdomNum]; // CPUが捨てる牌をランダムに決定
//                allHands[i].hand.splice(ramdomNum, 1); // CPUの手牌から捨てる牌を削除
//                allHands[i].discarded.push(CPUdiscard); // CPUの捨て牌に追加
//                console.log("CPU" + i + "の捨て牌:", CPUdiscard); 
//            }
//            elif (CPUstrangth === "1") {
//
//            }
//            elif (CPUstrangth === "2") {
//
//            }
//            elif (CPUstrangth === "3") {
//
//            }
//        }
//    }

}