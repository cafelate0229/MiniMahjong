// 変数
//let turn = 0; // 現在のターン
//let playerTurn = false; // プレイヤーのターン
//let CPUturn = 0;
//let CPUdiscard = null; // CPUが捨てる牌
//let playerWind = null; // プレイヤーの風
//let afterDiscard = false; // 一個前の人が捨てたかどうか
//let CPUstrength = sessionStorage.getItem("cpuStrength"); // CPUの強さ
//let allHands = JSON.parse(sessionStorage.getItem("allHands")); // 全員の手牌
//let handNum = sessionStorage.getItem("handNum"); // 手牌数
//let yamaNum = sessionStorage.getItem("yamaNum"); // 山の数
//let useYama = JSON.parse(sessionStorage.getItem("useYama")); // 残りの山牌
//const wind = ["東","南","西","北"]; // 風


// 最初の起家を決める
//function decideWind() {
//    const n = Math.floor(Math.random() * 4); // 0から3までのランダムな整数を生成
//    player1Wind = wind[n]; // プレイヤーの風を決定
//    player2Wind = wind[(n + 1) % 4]; // CPU1の風を決定
//    player3Wind = wind[(n + 2) % 4]; // CPU2の風を決定
//    player4Wind = wind[(n + 3) % 4]; // CPU3の風を決定
//    console.log("プレイヤー1の風:", player1Wind);
//    console.log("CPU1の風:", player2Wind);
//    console.log("CPU2の風:", player3Wind);
//    console.log("CPU3の風:", player4Wind);
//    sessionStorage.setItem("player1Wind", player1Wind); // プレイヤーの風を保存
//    sessionStorage.setItem("player2Wind", player2Wind);
//    sessionStorage.setItem("player3Wind", player3Wind);
//    sessionStorage.setItem("player4Wind", player4Wind);
//}

// ターンを進める関数
//function nextTurn() {
//    if (playerWind === "東" && turn === 0 || afterDiscard === true) { //起家ならプレイヤーのターン
//        playerTurn = true; 
//        afterDiscard = false; // CPU3が捨てたかどうかをリセット
//    }
//    else{
//        playerTurn = false;
//    }
//    turn++;
//    playerTurn = !playerTurn;
//}

//function PlayerAction(){

//}

//function Turn() {
    
//}

//function CPUAction() {
    if (playerTurn === false) {
        for (let i = 1; i < 4; i++) {
            if (CPUstrength === "0") {
                ramdomNum = Math.floor(Math.random() * handNum); // CPUの手牌の中からランダムに牌を選ぶ
                CPUdiscard = allHands[i].hand[ramdomNum]; // CPUが捨てる牌をランダムに決定
                allHands[i].hand.splice(ramdomNum, 1); // CPUの手牌から捨てる牌を削除
                allHands[i].discarded.push(CPUdiscard); // CPUの捨て牌に追加
                console.log("CPU" + i + "の捨て牌:", CPUdiscard); 
            }
            elif (CPUstrangth === "1") {

            }
            elif (CPUstrangth === "2") {

            }
            elif (CPUstrangth === "3") {

            }
        }
    }

//}