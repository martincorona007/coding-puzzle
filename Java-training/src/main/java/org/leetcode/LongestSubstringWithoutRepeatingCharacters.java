package org.leetcode;

import java.util.ArrayList;
import java.util.List;

public class LongestSubstringWithoutRepeatingCharacters {
    public int lengthOfLongestSubstring(String s) {
        List<Character> window = new ArrayList<>();

        int left = 0;
        int longestSubstring = 0;

        for (int right = 0; right < s.length(); right++){
            char c = s.charAt(right);

            if(window.contains(c)){
               // System.out.println("H1 L " + left + " R " + right);
            //    System.out.println("WINDOW " + window);

                window.subList(left,window.indexOf(c)+1).clear();
                window.add(c);
            }else {
                window.add(c);
            }
            int aux = window.size();
            longestSubstring = aux > longestSubstring ? aux : longestSubstring;
        }
        return longestSubstring;

    }
}
