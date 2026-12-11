package org.leetcode;

import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.assertArrayEquals;

public class ReverseStringTest {

    @Test
    public void testCase1() {
        char[] word = {'h', 'e', 'l', 'l', 'o'};
        ReverseString.reverseString(word);
        assertArrayEquals(new char[]{'o', 'l', 'l', 'e', 'h'}, word);
    }

    @Test
    public void testCase2() {
        char[] word = {'H', 'a', 'n', 'n', 'a', 'h'};
        ReverseString.reverseString(word);
        assertArrayEquals(new char[]{'h', 'a', 'n', 'n', 'a', 'H'}, word);
    }

    @Test
    public void testSingleCharacter() {
        char[] word = {'a'};
        ReverseString.reverseString(word);
        assertArrayEquals(new char[]{'a'}, word);
    }

    @Test
    public void testEmptyArray() {
        char[] word = {};
        ReverseString.reverseString(word);
        assertArrayEquals(new char[]{}, word);
    }
}
