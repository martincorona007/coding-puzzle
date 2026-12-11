# coding-puzzle
<a name ="coding-puzzle"></a>
My answers to LeetCode, HackerRank, Codewars etc.

# Project Structure
```bash
coding-puzzle/
├── Java-training/
│   └── src/
│       ├── main/java/
│       │   ├── org/codewars/
│       │   │   ├── CloseCompare.java
│       │   │   └── ...
│       │   └── org/leetcode/
│       │       ├── TwoSum.java
│       │       └── ...
│       └── test/java/
│           ├── org/codewars/
│           │   ├── CloseCompareTest.java
│           │   └── ...
│           └── org/leetcode/
│               ├── TwoSumTest.java
│               └── ...
├── javascript-training/
│   ├── src/
│   │   ├── codewars/
│   │   │   ├── multiply.js
│   │   │   └── ...
│   │   └── leetcode/
│   │       ├── validPalindrome.js
│   │       └── ...
│   └── test/
│       ├── codewars/
│       │   ├── multiplyTest.js
│       │   └── ...
│       └── leetcode/
│           ├── validPalindromeTest.js
│           └── ...
├── typescript-training/
│   ├── src/
│   │   ├── codewars/
│   │   │   ├── rockPaperScissors.ts
│   │   │   └── ...
│   │   └── leetcode/
│   │       ├── twoSum.ts
│   │       └── ...
│   └── test/
│       ├── codewars/
│       │   ├── rockPaperScissorsTest.ts
│       │   └── ...
│       └── leetcode/
│           ├── twoSumTest.ts
│           └── ...
└── RandomWebSites/
```

<details>
<summary>Leetcode Problems</summary>

<!-- LEETCODE:START -->
| # | Problem | LeetCode | Java | JavaScript | TypeScript |
|---|---|---|---|---|---|
| 1 | Two Sum | [link](https://leetcode.com/problems/two-sum/) | [Code](Java-training/src/main/java/org/leetcode/TwoSum.java) · [Test](Java-training/src/test/java/org/leetcode/TwoSumTest.java) | - | - |
| 3 | Longest Substring Without Repeating Characters | [link](https://leetcode.com/problems/longest-substring-without-repeating-characters/) | [Code](Java-training/src/main/java/org/leetcode/LongestSubstringWithoutRepeatingCharacters.java) · [Test](Java-training/src/test/java/org/leetcode/LongestSubstringWithoutRepeatingCharactersTest.java) | [Code](javascript-training/src/leetcode/longest_substring_without_repeating_characters.js) · [Test](javascript-training/test/leetcode/longest_substring_without_repeating_charactersTest.js) | - |
| 5 | Longest Palindromic Substring | [link](https://leetcode.com/problems/longest-palindromic-substring/) | [Code](Java-training/src/main/java/org/leetcode/LongestPalindromicSubstring.java) · [Test](Java-training/src/test/java/org/leetcode/LongestPalindromicSubstringTest.java) | - | - |
| 11 | Container With Most Water | [link](https://leetcode.com/problems/container-with-most-water/) | - | - | [Code](typescript-training/src/leetcode/Container_With_Most_Water.ts) |
| 13 | Roman to Integer | [link](https://leetcode.com/problems/roman-to-integer/) | - | [Code](javascript-training/src/leetcode/roman_to_integer.js) · [Test](javascript-training/test/leetcode/roman_to_integerTest.js) | - |
| 14 | Longest Common Prefix | [link](https://leetcode.com/problems/longest-common-prefix/) | [Code](Java-training/src/main/java/org/leetcode/LongestCommonPrefix.java) · [Test](Java-training/src/test/java/org/leetcode/LongestCommonPrefixTest.java) | - | - |
| 27 | Remove Element | [link](https://leetcode.com/problems/remove-element/) | [Code](Java-training/src/main/java/org/leetcode/RemoveElement.java) · [Test](Java-training/src/test/java/org/leetcode/RemoveElementTest.java) | - | - |
| 34 | Find First and Last Position of Element in Sorted Array | [link](https://leetcode.com/problems/find-first-and-last-position-of-element-in-sorted-array/) | - | [Code](javascript-training/src/leetcode/find_first_and_last_position_of_element_in_sorted_array.js) · [Test](javascript-training/test/leetcode/find_first_and_last_position_of_element_in_sorted_arrayTest.js) | - |
| 35 | Search Insert Position | [link](https://leetcode.com/problems/search-insert-position/) | - | [Code](javascript-training/src/leetcode/Search_Insert_Position.js) · [Test](javascript-training/test/leetcode/Search_Insert_PositionTest.js) | - |
| 42 | Trapping Rain Water | [link](https://leetcode.com/problems/trapping-rain-water/) | - | [Code](javascript-training/src/leetcode/Trapping_Rain_Water.js) · [Test](javascript-training/test/leetcode/Trapping_Rain_WaterTest.js) | - |
| 58 | Length of Last Word | [link](https://leetcode.com/problems/length-of-last-word/) | [Code](Java-training/src/main/java/org/leetcode/LengthOfLastWord.java) · [Test](Java-training/src/test/java/org/leetcode/LengthOfLastWordTest.java) | - | - |
| 66 | Plus One | [link](https://leetcode.com/problems/plus-one/) | [Code](Java-training/src/main/java/org/leetcode/PlusOne.java) · [Test](Java-training/src/test/java/org/leetcode/PlusOneTest.java) | - | - |
| 70 | Climbing Stairs | [link](https://leetcode.com/problems/climbing-stairs/) | - | - | [Code](typescript-training/src/leetcode/Climbing_Stairs.ts) |
| 75 | Sort Colors | [link](https://leetcode.com/problems/sort-colors/) | - | [Code](javascript-training/src/leetcode/Sort_Colors.js) · [Test](javascript-training/test/leetcode/Sort_ColorsTest.js) | - |
| 92 | Reverse Linked List II | [link](https://leetcode.com/problems/reverse-linked-list-ii/) | - | [Code](javascript-training/src/leetcode/Reverse_Linked_List_II.js) · [Test](javascript-training/test/leetcode/Reverse_Linked_List_IITest.js) | - |
| 125 | Valid Palindrome | [link](https://leetcode.com/problems/valid-palindrome/) | - | [Code](javascript-training/src/leetcode/Valid_Palindrome.js) · [Test](javascript-training/test/leetcode/Valid_PalindromeTest.js) | - |
| 136 | Single Number | [link](https://leetcode.com/problems/single-number/) | [Code](Java-training/src/main/java/org/leetcode/SingleNumber.java) · [Test](Java-training/src/test/java/org/leetcode/SingleNumberTest.java) | - | - |
| 151 | Reverse Words in a String | [link](https://leetcode.com/problems/reverse-words-in-a-string/) | [Code](Java-training/src/main/java/org/leetcode/ReverseWordsInAString.java) · [Test](Java-training/src/test/java/org/leetcode/ReverseWordsInAStringTest.java) | - | - |
| 169 | Majority Element | [link](https://leetcode.com/problems/majority-element/) | [Code](Java-training/src/main/java/org/leetcode/MajorityElements.java) · [Test](Java-training/src/test/java/org/leetcode/MajorityElementsTest.java) | - | - |
| 187 | Repeated DNA Sequences | [link](https://leetcode.com/problems/repeated-dna-sequences/) | [Code](Java-training/src/main/java/org/leetcode/RepeatedDnaSequences.java) · [Test](Java-training/src/test/java/org/leetcode/RepeatedDnaSequencesTest.java) | - | - |
| 206 | Reverse Linked List | [link](https://leetcode.com/problems/reverse-linked-list/) | - | [Code](javascript-training/src/leetcode/Reverse_Linked_List.js) · [Test](javascript-training/test/leetcode/Reverse_Linked_ListTest.js) | - |
| 217 | Contains Duplicate | [link](https://leetcode.com/problems/contains-duplicate/) | [Code](Java-training/src/main/java/org/leetcode/ContainsDuplicate.java) · [Test](Java-training/src/test/java/org/leetcode/ContainsDuplicateTest.java) | - | - |
| 225 | Implement Stack using Queues | [link](https://leetcode.com/problems/implement-stack-using-queues/) | - | [Code](javascript-training/src/leetcode/implement_stack_using_queues.js) · [Test](javascript-training/test/leetcode/implement_stack_using_queuesTest.js) | - |
| 232 | Implement Queue using Stacks | [link](https://leetcode.com/problems/implement-queue-using-stacks/) | - | [Code](javascript-training/src/leetcode/Implement_queue_using_stacks.js) · [Test](javascript-training/test/leetcode/Implement_queue_using_stacksTest.js) | - |
| 242 | Valid Anagram | [link](https://leetcode.com/problems/valid-anagram/) | [Code](Java-training/src/main/java/org/leetcode/ValidAnagram.java) · [Test](Java-training/src/test/java/org/leetcode/ValidAnagramTest.java) | - | - |
| 268 | Missing Number | [link](https://leetcode.com/problems/missing-number/) | - | [Code](javascript-training/src/leetcode/missing_number.js) · [Test](javascript-training/test/leetcode/missing_numberTest.js) | - |
| 273 | Integer to English Words | [link](https://leetcode.com/problems/integer-to-english-words/) | [Code](Java-training/src/main/java/org/leetcode/IntegerToEnglishWords.java) · [Test](Java-training/src/test/java/org/leetcode/IntegertoEnglishWordsTest.java) | - | - |
| 283 | Move Zeroes | [link](https://leetcode.com/problems/move-zeroes/) | [Code](Java-training/src/main/java/org/leetcode/MoveZeros.java) · [Test](Java-training/src/test/java/org/leetcode/MoveZerosTest.java) | - | - |
| 287 | Find the Duplicate Number | [link](https://leetcode.com/problems/find-the-duplicate-number/) | [Code](Java-training/src/main/java/org/leetcode/FindTheDuplicateNumber.java) · [Test](Java-training/src/test/java/org/leetcode/FindTheDuplicateNumberTest.java) | - | - |
| 344 | Reverse String | [link](https://leetcode.com/problems/reverse-string/) | [Code](Java-training/src/main/java/org/leetcode/ReverseString.java) · [Test](Java-training/src/test/java/org/leetcode/ReverseStringTest.java) | - | - |
| 387 | First Unique Character in a String | [link](https://leetcode.com/problems/first-unique-character-in-a-string/) | - | [Code](javascript-training/src/leetcode/first_unique_character_in_a_string.js) · [Test](javascript-training/test/leetcode/first_unique_character_in_a_stringTest.js) | - |
| 412 | Fizz Buzz | [link](https://leetcode.com/problems/fizz-buzz/) | [Code](Java-training/src/main/java/org/leetcode/FizzBuzz.java) · [Test](Java-training/src/test/java/org/leetcode/FizzBuzzTest.java) | - | - |
| 442 | Find All Duplicates in an Array | [link](https://leetcode.com/problems/find-all-duplicates-in-an-array/) | [Code](Java-training/src/main/java/org/leetcode/FindAllDuplicatesInAnArray.java) · [Test](Java-training/src/test/java/org/leetcode/FindAllDuplicatesInAnArrayTest.java) | - | - |
| 485 | Max Consecutive Ones | [link](https://leetcode.com/problems/max-consecutive-ones/) | - | [Code](javascript-training/src/leetcode/max_consecutive_ones.js) · [Test](javascript-training/test/leetcode/max_consecutive_onesTest.js) | - |
| 680 | Valid Palindrome II | [link](https://leetcode.com/problems/valid-palindrome-ii/) | - | [Code](javascript-training/src/leetcode/Valid_Palindrome_2.js) · [Test](javascript-training/test/leetcode/Valid_Palindrome_2Test.js) | - |
| 704 | Binary Search | [link](https://leetcode.com/problems/binary-search/) | - | [Code](javascript-training/src/leetcode/binary_search.js) · [Test](javascript-training/test/leetcode/binary_searchTest.js) | - |
| 844 | Backspace String Compare | [link](https://leetcode.com/problems/backspace-string-compare/) | - | [Code](javascript-training/src/leetcode/Backspace_String_Compare.js) · [Test](javascript-training/test/leetcode/Backspace_String_CompareTest.js) | - |
| 1351 | Count Negative Numbers in a Sorted Matrix | [link](https://leetcode.com/problems/count-negative-numbers-in-a-sorted-matrix/) | - | [Code](javascript-training/src/leetcode/count_negative_numbers_in_a_sorted_matrix.js) · [Test](javascript-training/test/leetcode/count_negative_numbers_in_a_sorted_matrixTest.js) | - |
| 2089 | Find Target Indices After Sorting Array | [link](https://leetcode.com/problems/find-target-indices-after-sorting-array/) | - | [Code](javascript-training/src/leetcode/find_target_indices_after_sorting_array.js) · [Test](javascript-training/test/leetcode/find_target_indices_after_sorting_arrayTest.js) | - |
| 2455 | Average Value of Even Numbers That Are Divisible by Three | [link](https://leetcode.com/problems/average-value-of-even-numbers-that-are-divisible-by-three/) | - | [Code](javascript-training/src/leetcode/Average_Value_of_Even_Numbers_That_Are_Divisible_by_Three.js) · [Test](javascript-training/test/leetcode/Average_Value_of_Even_Numbers_That_Are_Divisible_by_ThreeTest.js) | - |
| 2485 | Find the Pivot Integer | [link](https://leetcode.com/problems/find-the-pivot-integer/) | - | [Code](javascript-training/src/leetcode/Find_the_Pivot_Integer.js) · [Test](javascript-training/test/leetcode/Find_the_Pivot_IntegerTest.js) | - |
| 2529 | Maximum Count of Positive Integer and Negative Integer | [link](https://leetcode.com/problems/maximum-count-of-positive-integer-and-negative-integer/) | [Code](Java-training/src/main/java/org/leetcode/MaxiumCountOfPositiveIntegerAndNegativeInteger.java) · [Test](Java-training/src/test/java/org/leetcode/MaxiumCountOfPositiveIntegerAndNegativeIntegerTest.java) | - | - |
| 2535 | Difference Between Element Sum and Digit Sum of an Array | [link](https://leetcode.com/problems/difference-between-element-sum-and-digit-sum-of-an-array/) | - | [Code](javascript-training/src/leetcode/Diference_Between_Element_Sum_and_Digit_Sum_of_an_Array.js) · [Test](javascript-training/test/leetcode/Diference_Between_Element_Sum_and_Digit_Sum_of_an_ArrayTest.js) | - |
| 2536 | Increment Submatrices by One | [link](https://leetcode.com/problems/increment-submatrices-by-one/) | - | [Code](javascript-training/src/leetcode/Increment_Submatrices_by_One.js) · [Test](javascript-training/test/leetcode/Increment_Submatrices_by_OneTest.js) | - |
<!-- LEETCODE:END -->


</details>

<details>
<summary>HackerRank Problems</summary>

### HackerRank Problems
<table>
  <tr>
    <th>Questions</th>
    <th align="center">Language</th>
  </tr>
  <tr>
    <td>Arrays - DS </td>
    <td align="center"><a href="https://github.com/martincorona007/coding-puzzle/blob/main/HackerRank/ArrayDS.js">JavaScript</a></td>
  </tr>
  <tr>
    <td>2D Arrays - DS </td>
    <td align="center"><a href="https://github.com/martincorona007/coding-puzzle/blob/main/HackerRank/2DArrayDS.js">JavaScript</a></td>
  </tr>
  <tr>
    <td>HR Weather Observation Station 5 </td>
    <td align="center"><a href="https://github.com/martincorona007/coding-puzzle/blob/main/HackerRank/Wather_Observation_Station_5.sql">SQL</a></td>
  </tr>
  <tr>
    <td>Java String Reverse</td>
    <td align="center"><a href="https://github.com/martincorona007/coding-puzzle/blob/main/HackerRank/Java_String_Reverse.java">Java</a></td>
  </tr>


</table>
</details>



<details>
<summary>Codewars Problems</summary>

### Codewars Problems
<table>
  <tr>
    <th>Question</th>
    <th align="center">Language</th>
  </tr>
  <tr>
    <td>Sum of positive</td>
    <td align="center"><a href="https://github.com/martincorona007/coding-puzzle/blob/main/Codewars/Sum_of_positive.java">Java</a></td>
  </tr>
  <tr>
    <td>Removing elements</td>
    <td align="center"><a href="https://github.com/martincorona007/coding-puzzle/blob/main/Codewars/RemovingElements.java">Java</a></td>
  </tr>
  <tr>
    <td>Convert a string to an array</td>
    <td align="center"><a href="https://github.com/martincorona007/coding-puzzle/blob/main/Codewars/Convert_a_string_to_an_array.ts">Typescript</a></td>
  </tr>
  <tr>
    <td>Is the string uppercase?</td>
    <td align="center"><a href="https://github.com/martincorona007/coding-puzzle/blob/main/Codewars/%20Is_the_string_uppercase.java">Java</a></td>
  </tr>
    <tr>
    <td>Disemvowel Trolls</td>
    <td align="center"><a href="https://github.com/martincorona007/coding-puzzle/blob/main/Codewars/Disemvowel_Trolls.java">Java</a></td>

  </tr>
  <tr>
    <td>My head is at the wrong end</td>
    <td align="center"><a href="https://github.com/martincorona007/coding-puzzle/blob/main/Codewars/My_head_is_at_the_wrong_end.java">Java</a></td>
  </tr>
  <tr>
    <td>Opposite number</td>
    <td align="center"><a href="https://github.com/martincorona007/coding-puzzle/blob/main/Codewars/Opposite_number.java">Java</a></td>

  </tr>
  <tr>
    <td>Remove first and last character</td>
    <td align="center"><a href="https://github.com/martincorona007/coding-puzzle/blob/main/Codewars/RemoveFirstAndLastCharacter.java">Java</a></td>
  </tr>
    <tr>
    <td>Rock Paper Scissors</td>
    <td align="center"><a href="https://github.com/martincorona007/coding-puzzle/blob/main/Codewars/Rock_Paper_Scissors.ts">Typescript</a></td>

  </tr>
  <tr>
    <td>String ends with</td>
    <td align="center"><a href="https://github.com/martincorona007/coding-puzzle/blob/main/Codewars/StringEndsWith.java">Java</a></td>
  </tr>
  </tr>
    <tr>
    <td>Sum Arrays</td>
    <td align="center"><a href="https://github.com/martincorona007/coding-puzzle/blob/main/Codewars/Sum_Arrays.java">Java</a></td>

  </tr>

</table>
</details>

# Getting Started

---
## Prerequisites
**JavaScript / TypeScript**
- [Node.js](https://nodejs.org/) v18 or higher
- npm v9 or higher (bundled with Node.js)

**Java**
- [JDK](https://adoptium.net/) 17 or higher
- Gradle 8.14 or higher

## Testing Stack

**JavaScript / TypeScript**
- **[Mocha](https://mochajs.org/)** — test runner (`describe` / `it`)
- **[Chai](https://www.chaijs.com/)** — assertion library (`assert`)
- **[ts-node](https://typestrong.org/ts-node/)** — runs TypeScript test/source files directly without a separate build step *(TypeScript repo only)*
  
**Java**
- **[JUnit 5](https://junit.org/junit5/)** — test framework (`@Test`, `assertEquals`)
- **[Gradle](https://gradle.org/)** — build tool and test runner (`./gradlew test`)

## Installation

**JavaScript / TypeScript**
```bash
npm install
```

**Java** — dependencies are resolved automatically the first time you run `./gradlew build` or `./gradlew test`; no separate install step needed.

# Running Tests

## **JavaScript / TypeScript**
```bash
npm test
```
This runs all test files matching `test/**/*Test.ts` (or `.js`, depending on the repo) via Mocha.

## **Java**
###  Run all classes
```bash
./gradlew test
```
This runs all classes ending in `Test` under `src/test/java` via Gradle's built-in JUnit Platform support.


#####  Run all tests

```bash
./gradlew test --tests "org.leetcode.ValidAnagramTest.*"
```

###  Run a specific test class

```bash
./gradlew test --tests "org.leetcode.ValidAnagramTest"
```

### Run a single test method

```bash
./gradlew test --tests "org.leetcode.ValidAnagramTest.testCase2"
```


### Run Tests using IntelliJ IDEA

1. Open `JavaLeetCode` and test folder
2. Click the 🟢 green play button:

    * Next to class → runs all tests
    * Next to method → runs a single test

---





<div align="right">
    <b><a href="#coding-puzzle">back to top</a></b>
</div>
