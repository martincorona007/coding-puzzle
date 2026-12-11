package org.leetcode;

import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.assertArrayEquals;

public class MoveZerosTest {
    MoveZeros instance = new MoveZeros();

    @Test
    public void testCase1() {
        int[] nums = {0, 1, 0, 3, 12};
        instance.moveZeros(nums);
        assertArrayEquals(new int[]{1, 3, 12, 0, 0}, nums);
    }

    @Test
    public void testCase2() {
        int[] nums = {0};
        instance.moveZeros(nums);
        assertArrayEquals(new int[]{0}, nums);
    }

    @Test
    public void testNoZeros() {
        int[] nums = {1, 2, 3};
        instance.moveZeros(nums);
        assertArrayEquals(new int[]{1, 2, 3}, nums);
    }

    @Test
    public void testZerosAtTheStart() {
        int[] nums = {0, 0, 1};
        instance.moveZeros(nums);
        assertArrayEquals(new int[]{1, 0, 0}, nums);
    }

    @Test
    public void testEmptyArray() {
        int[] nums = {};
        instance.moveZeros(nums);
        assertArrayEquals(new int[]{}, nums);
    }
}
