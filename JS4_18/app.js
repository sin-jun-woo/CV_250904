// node app.js 로 결과 확인
// 정답 :
// monday: 4
// tuesday: 2
// wednesday: 0
// thursday: 1
// friday: 0
// saturday: 1
// sunday: 2

// 'dailyToDoCounts'라는 이름의 상수 객체를 선언합니다.
// 이 객체는 각 요일(key)에 해당하는 할 일의 개수(value)를 저장합니다.
const dailyToDoCounts = {
  monday: 4,
  tuesday: 2,
  wednesday: 0,
  thursday: 1,
  friday: 0,
  saturday: 1,
  sunday: 2,
};

// Object.entries() 메서드는 주어진 객체의 [키(key), 값(value)] 쌍으로 이루어진 배열을 반환합니다.
// 예: [['monday', 4], ['tuesday', 2], ['wednesday', 0], ...]
const todoEntries = Object.entries(dailyToDoCounts);

// for...of 반복문은 배열(todoEntries)의 각 요소를 순회합니다.
// 반복문의 각 순회에서 'entry' 변수에는 하나의 [키, 값] 배열이 할당됩니다.
// 예를 들어, 첫 번째 순회에서 entry는 ['monday', 4]가 됩니다.
for (entry of todoEntries) {
  // entry[0]은 키(요일 이름, 예: 'monday')를 가리킵니다.
  // entry[1]은 값(할 일 개수, 예: 4)을 가리킵니다.
  // 이 둘을 ": " 문자열과 함께 조합하여 콘솔에 출력합니다.
  console.log(entry[0] + ": " + entry[1]);
}
