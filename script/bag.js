// ==========================================================================
// [최종 완성형] 내 가방 보기 (bag.js)
// ==========================================================================

/**
 * 가방 속 소지품 목록을 가공하여 알림창으로 출력하는 함수입니다.
 * HTML에서 onclick="showMyBag()"을 호출하면 실행됩니다.
 */
function showMyBag() {
    // [추가 실습] <html lang="en"> 페이지에서는 목록이 영어로 출력됩니다.
    var EN = document.documentElement.lang === 'en';

    // 1. [과제 요구사항] 소지품 객체(이름, 수량)들이 담긴 배열 데이터 정의
    var myBag = EN
        ? [
            { name: "Passport ✈️", count: 1 },
            { name: "Smartphone 📱", count: 2 },
            { name: "Wallet 💳", count: 1 },
            { name: "Wireless Earbuds 🎧", count: 1 },
            { name: "Eye Drops 💧", count: 5 }
        ]
        : [
            { name: "여권 ✈️", count: 1 },
            { name: "스마트폰 📱", count: 2 },
            { name: "지갑 💳", count: 1 },
            { name: "무선 이어폰 🎧", count: 1 },
            { name: "인공눈물 💧", count: 5 }
        ];

    // 2. 출력할 텍스트의 기본 머리말 세팅
    var resultText = EN ? "🎒 [What's in My Bag]\n" : "🎒 [내 가방 속 물품 목록]\n";
    resultText += "━━━━━━━━━━━━━━━━━━━━━\n";

    // 총 물품 개수(수량의 합)를 누적 계산할 변수 추가 (디벨롭 포인트)
    var totalCount = 0;

    // 3. [과제 요구사항] ★ for...in 루프를 활용한 데이터 순회 및 가공
    for (var i in myBag) {
        // 배열 내 각 객체의 프로퍼티(name, count)에 안전하게 접근합니다.
        var item = myBag[i];

        resultText += EN
            ? "• " + item.name + " : " + item.count + "\n"
            : "• " + item.name + " : " + item.count + "개\n";

        // 수량을 전부 더해 총 소지품 개수를 계산합니다.
        totalCount += item.count;
    }

    // 4. 결과 마무리 안내선 및 정량 요약 정보 추가
    resultText += "━━━━━━━━━━━━━━━━━━━━━\n";
    resultText += EN
        ? "• Item types : " + myBag.length + "\n" + "• Total items : " + totalCount
        : "• 물품 종류 : 총 " + myBag.length + "가지\n" + "• 전체 수량 : 총 " + totalCount + "개";

    // 5. 정돈된 텍스트 양식의 브라우저 alert창 출력
    alert(resultText);
}