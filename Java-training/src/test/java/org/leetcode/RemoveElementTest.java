package org.leetcode;

import org.junit.jupiter.api.Test;

import java.util.Arrays;

import static org.junit.jupiter.api.Assertions.assertArrayEquals;
import static org.junit.jupiter.api.Assertions.assertEquals;

public class RemoveElementTest {
    RemoveElement instance = new RemoveElement();

    // LeetCode accepts the first k elements in any order, so compare them sorted.
    private int[] firstK(int[] nums, int k) {
        int[] firstK = Arrays.copyOf(nums, k);
        Arrays.sort(firstK);
        return firstK;
    }

    @Test
    public void testCase1() {
        int[] nums = {3, 2, 2, 3};
        int k = instance.removeElement(nums, 3);
        assertEquals(2, k);
        assertArrayEquals(new int[]{2, 2}, firstK(nums, k));
    }

    @Test
    public void testCase2() {
        int[] nums = {0, 1, 2, 2, 3, 0, 4, 2};
        int k = instance.removeElement(nums, 2);
        assertEquals(5, k);
        assertArrayEquals(new int[]{0, 0, 1, 3, 4}, firstK(nums, k));
    }

    @Test
    public void testEveryElementRemoved() {
        int[] nums = {2, 2};
        assertEquals(0, instance.removeElement(nums, 2));
    }

    @Test
    public void testValueNotPresent() {
        int[] nums = {1, 2};
        int k = instance.removeElement(nums, 3);
        assertEquals(2, k);
        assertArrayEquals(new int[]{1, 2}, firstK(nums, k));
    }
}
