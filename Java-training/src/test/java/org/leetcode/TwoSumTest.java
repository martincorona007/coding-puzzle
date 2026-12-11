package org.leetcode;

import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.assertArrayEquals;

public class TwoSumTest {
    TwoSum instance = new TwoSum();

    // twoSum: brute force O(n^2)
    @Test
    public void testCase1() {
        assertArrayEquals(new int[]{0, 1}, instance.twoSum(new int[]{2, 7, 11, 15}, 9));
    }

    @Test
    public void testCase2() {
        assertArrayEquals(new int[]{1, 2}, instance.twoSum(new int[]{3, 2, 4}, 6));
    }

    @Test
    public void testCase3() {
        assertArrayEquals(new int[]{0, 1}, instance.twoSum(new int[]{3, 3}, 6));
    }

    // twoSumV1: HashMap O(n)
    @Test
    public void testCase1V1() {
        assertArrayEquals(new int[]{0, 1}, instance.twoSumV1(new int[]{2, 7, 11, 15}, 9));
    }

    @Test
    public void testCase2V1() {
        assertArrayEquals(new int[]{1, 2}, instance.twoSumV1(new int[]{3, 2, 4}, 6));
    }

    @Test
    public void testCase3V1() {
        assertArrayEquals(new int[]{0, 1}, instance.twoSumV1(new int[]{3, 3}, 6));
    }
}
