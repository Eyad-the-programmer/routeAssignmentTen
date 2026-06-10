/**
 * Bonus — LeetCode: Longest Common Prefix
 * https://leetcode.com/problems/longest-common-prefix/
 *
 * @param {string[]} strs
 * @return {string}
 */
const longestCommonPrefix = (strs) => {
  if (!strs.length) return "";

  // Sort the array — the common prefix of the first and last
  // sorted strings will be the common prefix of all strings
  strs.sort();

  const first = strs[0];
  const last = strs[strs.length - 1];

  let i = 0;
  while (i < first.length && first[i] === last[i]) {
    i++;
  }

  return first.slice(0, i);
};
