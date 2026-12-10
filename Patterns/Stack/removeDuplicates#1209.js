/**
 * @param {string} s
 * @param {number} k
 * @return {string}
 */
var removeDuplicates = function (s, k) {
  if (!s || !s.length) return "";
  if (!k) return s;

  let stack = [];
  for (let char of s) {
    if (
      stack.length === 0 ||
      (stack.length > 0 && stack[stack.length - 1][0] !== char)
    ) {
      stack.push([char, 1]);
    } else {
      stack[stack.length - 1][1] = stack[stack.length - 1][1] + 1;
    }
    // check the last stack char frequency with k integer
    if (stack[stack.length - 1][1] === k) {
      stack.pop();
    }
  }
  let str = "";
  for (let arr of stack) {
    str += arr[0].repeat(arr[1]);
  }
  return str;
};
