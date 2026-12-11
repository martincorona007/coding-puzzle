package org.leetcode;

import org.junit.jupiter.api.Test;

import java.util.Arrays;

import static org.junit.jupiter.api.Assertions.assertEquals;

public class FizzBuzzTest {
    FizzBuzz instance = new FizzBuzz();

    @Test
    public void testCase1() {
        assertEquals(Arrays.asList("1", "2", "Fizz"), instance.fizzBuzz(3));
    }

    @Test
    public void testCase2() {
        assertEquals(Arrays.asList("1", "2", "Fizz", "4", "Buzz"), instance.fizzBuzz(5));
    }

    @Test
    public void testCase3() {
        assertEquals(Arrays.asList("1", "2", "Fizz", "4", "Buzz", "Fizz", "7", "8", "Fizz", "Buzz",
                "11", "Fizz", "13", "14", "FizzBuzz"), instance.fizzBuzz(15));
    }

    @Test
    public void testSingleNumber() {
        assertEquals(Arrays.asList("1"), instance.fizzBuzz(1));
    }
}
