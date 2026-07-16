// ==========================================================================
// [최종 완성형] Up-Down 숫자 맞추기 게임 (upDown.js)
// ==========================================================================

/**
 * HTML의 게임 시작 버튼(onclick="startGame()")을 클릭하면 호출되는 함수입니다.
 * [추가 실습] <html lang="en"> 페이지에서는 안내 문구가 영어로 출력됩니다.
 */
function startGame() {
    var EN = document.documentElement.lang === 'en';
    // [단계 1] 컴퓨터가 1부터 50 사이의 무작위 숫자(정수) 하나를 생성합니다.
    var computerNum = Math.floor(Math.random() * 50) + 1;
    
    // 시도 횟수를 기록할 카운터 변수 초기화
    var count = 0;

    // [개발자용 팁] F12 개발자 도구의 콘솔 탭에서 정답을 미리 확인해 볼 수 있습니다.
    console.log("🤫 이번 판 컴퓨터의 비밀 숫자: " + computerNum);

    // [단계 2] 사용자가 맞출 때까지 반복해서 기회를 주는 무한 루프 시작
    while (true) {
        // prompt() 창을 띄워 사용자에게 입력을 받습니다.
        var userInput = prompt(EN
            ? "Guess the secret number between 1 and 50!\n(Press 'Cancel' to quit the game)"
            : "1부터 50 사이의 숫자 중 컴퓨터가 생각한 숫자는 무엇일까요?\n(게임을 종료하려면 '취소'를 누르세요)");

        // [방어 코드 1] 사용자가 '취소' 버튼을 누르거나 창을 닫은 경우 (userInput이 null로 반환됨)
        if (userInput === null) {
            alert(EN ? "❌ Game cancelled. Come back anytime!"
                     : "❌ 게임이 취소되었습니다. 언제든 다시 도전해 보세요!");
            break; // 루프를 탈출하여 게임을 정상 종료합니다.
        }

        // [방어 코드 2] 사용자가 아무것도 입력하지 않고 '확인'을 누른 경우 (빈 문자열)
        if (userInput.trim() === "") {
            alert(EN ? "⚠️ Please enter a number and try again."
                     : "⚠️ 숫자를 입력해 주셔야 합니다. 다시 시도해 주세요.");
            continue; // 아래 코드를 실행하지 않고 루프의 처음으로 돌아갑니다.
        }

        // 입력받은 문자열을 정수형 숫자로 안전하게 파싱합니다.
        var userGuess = Number(userInput);

        // [방어 코드 3] 사용자가 숫자가 아닌 문자(예: "abc")를 입력했거나 범위(1~50)를 벗어난 경우
        if (isNaN(userGuess) || userGuess < 1 || userGuess > 50) {
            alert(EN ? "⚠️ Invalid number! Please enter an integer between 1 and 50."
                     : "⚠️ 올바른 숫자가 아닙니다! 1부터 50 사이의 정수만 입력해 주세요.");
            continue; // 루프의 처음으로 돌아가 기회를 다시 제공합니다.
        }

        // 정상적으로 올바른 숫자를 입력했으므로 시도 횟수를 1 증가시킵니다.
        count++;

        // [단계 3] 입력한 값과 컴퓨터의 비밀 숫자를 비교 분석하여 피드백을 제공합니다.
        if (userGuess === computerNum) {
            // [정답] 축하 메시지와 총 시도 횟수를 띄우고 게임을 종료합니다.
            alert(EN ? "🎉 Congratulations! You got it in " + count + " tries."
                     : "🎉 축하합니다! " + count + "번 만에 맞추셨습니다.");
            break; // 정답을 맞췄으므로 루프를 탈출하여 함수를 끝마칩니다.

        } else if (userGuess > computerNum) {
            // [Down] 사용자가 더 큰 값을 입력했을 때
            alert(EN ? "🔽 Down! Try a smaller number. (Attempt " + count + ")"
                     : "🔽 Down! 더 작은 숫자를 입력해 보세요. (현재 " + count + "회 도전 중)");

        } else {
            // [Up] 사용자가 더 작은 값을 입력했을 때 (userGuess < computerNum인 경우)
            alert(EN ? "🔼 Up! Try a bigger number. (Attempt " + count + ")"
                     : "🔼 Up! 더 큰 숫자를 입력해 보세요. (현재 " + count + "회 도전 중)");
        }
    }
}