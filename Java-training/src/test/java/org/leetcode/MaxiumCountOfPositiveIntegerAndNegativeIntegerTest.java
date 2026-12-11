package org.leetcode;

import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.assertEquals;

public class MaxiumCountOfPositiveIntegerAndNegativeIntegerTest {
    MaxiumCountOfPositiveIntegerAndNegativeInteger instance = new MaxiumCountOfPositiveIntegerAndNegativeInteger();

    @Test
    public void testCase1() {
        // 3 negatives, 3 positives
        assertEquals(3, instance.maximumCount(new int[]{-2, -1, -1, 1, 2, 3}));
    }

    @Test
    public void testCase2() {
        // zeros are neither positive nor negative
        assertEquals(3, instance.maximumCount(new int[]{-3, -2, -1, 0, 0, 1, 2}));
    }

    @Test
    public void testCase3() {
        assertEquals(4, instance.maximumCount(new int[]{5, 20, 66, 1314}));
    }

    @Test
    public void testOnlyZeros() {
        assertEquals(0, instance.maximumCount(new int[]{0, 0}));
    }
}
