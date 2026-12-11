package org.leetcode;

import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.assertEquals;

public class FindTheDuplicateNumberTest {
    // The solution keeps a HashSet in a field, so every test needs a fresh instance.
    // JUnit creates a new test-class instance per @Test method, so this field is fresh each time.
    FindTheDuplicateNumber instance = new FindTheDuplicateNumber();

    @Test
    public void testCase1() {
        assertEquals(2, instance.findDuplicateV1(new int[]{1, 3, 4, 2, 2}));
    }

    @Test
    public void testCase2() {
        assertEquals(3, instance.findDuplicateV1(new int[]{3, 1, 3, 4, 2}));
    }

    @Test
    public void testCase3() {
        assertEquals(3, instance.findDuplicateV1(new int[]{3, 3, 3, 3, 3}));
    }

    @Test
    public void testSmallestArray() {
        assertEquals(1, instance.findDuplicateV1(new int[]{1, 1}));
    }
}
