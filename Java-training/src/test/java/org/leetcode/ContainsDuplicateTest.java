package org.leetcode;

import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

public class ContainsDuplicateTest {
    ContainsDuplicate instance = new ContainsDuplicate();

    @Test
    public void testCase1() {
        assertTrue(instance.containsDuplicate(new int[]{1, 2, 3, 1}));
    }

    @Test
    public void testCase2() {
        assertFalse(instance.containsDuplicate(new int[]{1, 2, 3, 4}));
    }

    @Test
    public void testCase3() {
        assertTrue(instance.containsDuplicate(new int[]{1, 1, 1, 3, 3, 4, 3, 2, 4, 2}));
    }

    @Test
    public void testEmptyArray() {
        assertFalse(instance.containsDuplicate(new int[]{}));
    }
}
