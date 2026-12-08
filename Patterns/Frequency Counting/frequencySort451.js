/**
 * @param {string} s
 * @return {string}
 */
var frequencySort = function (s) {
  if (!s || !s.length) return "";
  let map = new Map();
  for (let char of s) {
    map.set(char, map.get(char) ? map.get(char) + 1 : 1);
  }
  const sortedArr = [...map].sort((a, b) => b[1] - a[1]);
  const sortedMap = new Map(sortedArr);
  let str = "";
  const keys = sortedMap.keys();
  for (let key of keys) {
    str += key.repeat(sortedMap.get(key));
  }
  return str;
  // Using reduce method
  // const charMap = s.split('').reduce((acc, cur) => {acc[cur] = (acc[cur] || 0) + 1; return acc} , {})
  // const sortedArr = Object.keys(charMap).sort((a, b) => charMap[b] - charMap[a]);
  // return sortedArr.reduce((acc, cur) => acc + cur.repeat(charMap[cur]) ,'')
};
