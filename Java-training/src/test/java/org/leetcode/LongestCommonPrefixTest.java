package org.leetcode;

import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.assertEquals;

public class LongestCommonPrefixTest {

    @Test
    public void testCase1() {
        assertEquals("fl", LongestCommonPrefix.longestCommonPrefix(new String[]{"flower", "flow", "flight"}));
    }

    @Test
    public void testCase2() {
        assertEquals("", LongestCommonPrefix.longestCommonPrefix(new String[]{"dog", "racecar", "car"}));
    }

    @Test
    public void testCase3() {
        assertEquals("ab", LongestCommonPrefix.longestCommonPrefix(new String[]{"abc", "ab", "abcd"}));
    }

    @Test
    public void testCase4() {
        assertEquals("inter", LongestCommonPrefix.longestCommonPrefix(new String[]{"interstellar", "internet", "internal"}));
    }

    @Test
    public void testSingleEmptyString() {
        assertEquals("", LongestCommonPrefix.longestCommonPrefix(new String[]{""}));
    }

    @Test
    public void testEmptyArray() {
        assertEquals("", LongestCommonPrefix.longestCommonPrefix(new String[]{}));
    }
}
