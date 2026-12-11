package org.leetcode;

import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.assertArrayEquals;

public class PlusOneTest {
    PlusOne instance = new PlusOne();

    @Test
    public void testCase1() {
        assertArrayEquals(new int[]{1, 2, 4}, instance.plusOne(new int[]{1, 2, 3}));
    }

    @Test
    public void testCase2() {
        assertArrayEquals(new int[]{4, 3, 2, 2}, instance.plusOne(new int[]{4, 3, 2, 1}));
    }

    @Test
    public void testCase3() {
        // 9 + 1 needs a new digit
        assertArrayEquals(new int[]{1, 0}, instance.plusOne(new int[]{9}));
    }

    @Test
    public void testAllNines() {
        assertArrayEquals(new int[]{1, 0, 0}, instance.plusOne(new int[]{9, 9}));
    }

    @Test
    public void testCarryDoesNotGrowTheArray() {
        assertArrayEquals(new int[]{2, 0}, instance.plusOne(new int[]{1, 9}));
    }
}
