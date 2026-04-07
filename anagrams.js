/* Given two strings s and p, return an array of all the start indices of p's anagrams in s. You may return the answer in any order.

Example 1:
Input: s = "cbaebabacd", p = "abc"
Output: [0,6]
Explanation:The substring with start index = 0 is "cba", which is an anagram of "abc".
The substring with start index = 6 is "bac", which is an anagram of "abc".

Example 2:
Input: s = "abab", p = "ab"
Output: [0,1,2]
Explanation:The substring with start index = 0 is "ab", which is an anagram of "ab".
The substring with start index = 1 is "ba", which is an anagram of "ab".
The substring with st 
*/

const anagramFunction = (s,p) => {
   const pLength= p.length;
   const orderedP = p.split('').sort().join('');

   const indexAnagrams = [];

   for (let i =0 ; i<(s.length - (pLength-1)); i++) {
    const temporaryAnagramOrdered = s.slice(i, i+pLength ).split('').sort().join('')
    if(temporaryAnagramOrdered === orderedP){
        indexAnagrams.push(i)
    }
   }
   return indexAnagrams;
};

console.log(anagramFunction( "cbaebabacd", "abc"))
console.log(anagramFunction( "abab", "ab"))