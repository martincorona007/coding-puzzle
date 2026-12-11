package org.leetcode;

import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.assertEquals;

public class MajorityElementsTest {
    MajorityElements instance = new MajorityElements();

    @Test
    public void testCase1() {
        assertEquals(3, instance.majorityElement(new int[]{3, 2, 3}));
    }

    @Test
    public void testCase2() {
        assertEquals(2, instance.majorityElement(new int[]{2, 2, 1, 1, 1, 2, 2}));
    }

    @Test
    public void testSingleElement() {
        assertEquals(1, instance.majorityElement(new int[]{1}));
    }
}
