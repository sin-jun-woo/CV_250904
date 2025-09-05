// node app.js 로 결과 확인
// 정답 :
// 책 정보의 키: [ 'title', 'author', 'year' ]
// 책 정보의 값: [ 'The Great Gatsby', 'F. Scott Fitzgerald', 1925 ]

// 'bookInfo'라는 이름의 상수 객체를 선언합니다.
// 이 객체는 책의 제목(title), 저자(author), 출판 연도(year) 정보를 속성으로 가집니다.
const bookInfo = {
  title: "The Great Gatsby",
  author: "F. Scott Fitzgerald",
  year: 1925,
};

// Object.keys() 메서드는 주어진 객체의 속성 '키(key)'들을 배열로 반환합니다.
// 'bookInfo' 객체의 키인 'title', 'author', 'year'가 배열 형태로 'keys' 상수에 저장됩니다.
const keys = Object.keys(bookInfo);
console.log("책 정보의 키:", keys);

// Object.values() 메서드는 주어진 객체의 속성 '값(value)'들을 배열로 반환합니다.
// 'bookInfo' 객체의 값인 'The Great Gatsby', 'F. Scott Fitzgerald', 1925가 배열 형태로 'values' 상수에 저장됩니다.
const values = Object.values(bookInfo);
console.log("책 정보의 값:", values);
