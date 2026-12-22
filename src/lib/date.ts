// 날짜는 한국 시간으로 보여 준다. 빌드하는 컴퓨터의 시간대와 상관없다.
const timeZone = 'Asia/Seoul';
const iso = new Intl.DateTimeFormat('sv-SE', { timeZone });
const long = new Intl.DateTimeFormat('ko-KR', { timeZone, dateStyle: 'long' });

/** 2024-06-17 */
export const isoDate = (date: Date) => iso.format(date);
/** 2024년 6월 17일 */
export const longDate = (date: Date) => long.format(date);
