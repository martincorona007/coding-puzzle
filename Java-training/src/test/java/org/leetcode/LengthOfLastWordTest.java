package org.leetcode;

import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.assertEquals;

public class LengthOfLastWordTest {
    LengthOfLastWord instance = new LengthOfLastWord();

    @Test
    public void testCase1() {
        assertEquals(5, instance.lengthOfLastWord("Hello World"));
    }

    @Test
    public void testCase2() {
        // leading, middle and trailing spaces
        assertEquals(4, instance.lengthOfLastWord("   fly me   to   the moon  "));
    }

    @Test
    public void testCase3() {
        assertEquals(6, instance.lengthOfLastWord("luffy is still joyboy"));
    }

    @Test
    public void testSingleCharacter() {
        assertEquals(1, instance.lengthOfLastWord("a"));
    }
}
