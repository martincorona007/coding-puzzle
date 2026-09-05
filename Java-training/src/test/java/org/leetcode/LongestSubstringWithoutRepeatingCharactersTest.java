package org.leetcode;

import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.assertEquals;

public class LongestSubstringWithoutRepeatingCharactersTest {

    LongestSubstringWithoutRepeatingCharacters instance = new LongestSubstringWithoutRepeatingCharacters();

    @Test
    public void test1(){
        //Arrange
        int expectdResult = 3;
        String substring = "abcabcbb";
        //Act
        int actualResult = instance.lengthOfLongestSubstring(substring);
        //Assert
        assertEquals(expectdResult,actualResult);

    }

    @Test
    public void test2(){
        //Arrange
        int expectedResult = 1;
        String substring = "bbbbb";
        //Act
        int actualResult = instance.lengthOfLongestSubstring(substring);
        //Assert
        assertEquals(expectedResult,actualResult);

    }

    @Test
    public void test3(){
        //Arrange
        int expectedResult = 3;
        String substring = "pwwkew";
        //Act
        int actualResult = instance.lengthOfLongestSubstring(substring);
        //Assert
        assertEquals(expectedResult,actualResult);

    }
}
