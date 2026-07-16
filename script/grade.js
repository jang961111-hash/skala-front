// ==========================================================================
// [최종 완성형] 3과목 성적 계산기 (grade.js)
// ==========================================================================

/**
 * 성적 계산기 실행 함수
 * HTML에서 onclick="checkGrade()"를 호출하면 이 코드가 실행됩니다.
 */
function checkGrade() {
    // [추가 실습] <html lang="en"> 페이지에서는 안내 문구가 영어로 출력됩니다.
    var EN = document.documentElement.lang === 'en';

    // [단계 1] 과목 이름이 담긴 배열 선언 (오타 수정: JavaScript)
    var subjects = ["HTML", "CSS", "JavaScript"];
    
    // 총점을 저장할 누적 변수 초기화
    var total = 0;

    // [단계 2] 배열의 길이(subjects.length = 3)만큼 반복문을 돌리며 점수 입력받기
    for (var i = 0; i < subjects.length; i++) {
        
        // prompt창을 통해 현재 인덱스(i) 과목의 점수를 입력받습니다.
        var userInput = prompt(EN
            ? "Enter your " + subjects[i] + " score. (0 ~ 100)"
            : subjects[i] + " 점수를 입력해 주세요. (0 ~ 100)");

        // [방어 코드 1] 사용자가 입력창에서 '취소'를 누른 경우 (userInput === null)
        if (userInput === null) {
            alert(EN ? "❌ Grade calculation cancelled."
                     : "❌ 성적 계산이 취소되었습니다. 계산기를 종료합니다.");
            return; // 함수 자체를 즉시 탈출(종료)합니다.
        }

        // 입력받은 값을 공백 제거 후 숫자형 데이터로 변환합니다.
        var score = Number(userInput);

        // [방어 코드 2] 사용자가 아무것도 적지 않았거나, 숫자가 아닌 값을 입력했거나, 점수 범위(0~100)를 벗어난 경우
        if (userInput.trim() === "" || isNaN(score) || score < 0 || score > 100) {
            alert(EN ? "⚠️ Invalid score. Please enter a number between 0 and 100."
                     : "⚠️ 올바른 점수가 아닙니다. 0부터 100 사이의 숫자로 다시 입력해 주세요.");
            i--; // 잘못 입력했으므로 루프 인덱스를 1 깎아서 현재 과목의 점수를 다시 입력받도록 유도합니다.
            continue; // 아래 누적 코드를 건너뛰고 루프 처음으로 돌아갑니다.
        }

        // 검증을 마친 올바른 점수를 총점에 누적하여 더합니다.
        total = total + score;
    }

    // [단계 3] 모든 과목의 점수 누적이 끝나면 평균 점수를 구합니다.
    var average = total / subjects.length;

    // [단계 4] 평균 점수가 60점 이상이면 합격, 60점 미만이면 불합격 여부를 판정합니다.
    var result = "";
    if (average >= 60) {
        result = EN ? "🎉 Passed! Selected as an outstanding student."
                    : "🎉 합격입니다! 우수자로 선정되었습니다.";
    } else {
        result = EN ? "❌ Failed. Better luck next time!"
                    : "❌ 불합격입니다. 다음 기회에 힘내세요!";
    }

    // [단계 5] 취합된 성적 결과를 줄바꿈 기호(\n)를 사용해 최종 알림창으로 출력합니다.
    alert(EN
        ? "====== 📊 Grade Report ======\n" +
          "• Total: " + total + " pts (out of 300)\n" +
          "• Average: " + average.toFixed(1) + " pts\n" +
          "---------------------------\n" +
          "• Result: " + result
        : "====== 📊 성적 결과표 ======\n" +
          "• 총점: " + total + "점 (300점 만점)\n" +
          "• 평균: " + average.toFixed(1) + "점\n" + // 소수점 첫째 자리까지 깔끔하게 제한
          "---------------------------\n" +
          "• 결과: " + result
    );
}