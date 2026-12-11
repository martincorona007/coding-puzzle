package org.leetcode;

import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.assertEquals;

public class SingleNumberTest {
    // The solution keeps a HashSet in a field, so every test needs a fresh instance.
    // JUnit creates a new test-class instance per @Test method, so this field is fresh each time.
    SingleNumber instance = new SingleNumber();

    @Test
    public void testCase1() {
        assertEquals(1, instance.singleNumberV1(new int[]{2, 2, 1}));
    }

    @Test
    public void testCase2() {
        assertEquals(4, instance.singleNumberV1(new int[]{4, 1, 2, 1, 2}));
    }

    @Test
    public void testCase3() {
        assertEquals(1, instance.singleNumberV1(new int[]{1}));
    }
}
