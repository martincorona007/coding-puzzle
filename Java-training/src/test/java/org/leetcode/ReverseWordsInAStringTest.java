package org.leetcode;

import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.assertEquals;

public class ReverseWordsInAStringTest {

    ReverseWordsInAString instance = new ReverseWordsInAString();

    @Test
    public void test1(){
        //Arrange
            String s = "the sky is blue";
            String expectedResult = "blue is sky the";
        //Act
            String actualResult = instance.reverseWords(s);
        //Assert
            assertEquals(expectedResult,actualResult);
    }
    @Test
    public void test2(){
        //Arrange
        String s = "  hello world  ";
        String expectedResult = "world hello";
        //Act
        String actualResult = instance.reverseWords(s);
        //Assert
        assertEquals(expectedResult,actualResult);
    }

    @Test
    public void test3(){
        //Arrange
        String s = "a good   example";
        String expectedResult = "example good a";
        //Act
        String actualResult = instance.reverseWords(s);
        //Assert
        assertEquals(expectedResult,actualResult);
    }
}
