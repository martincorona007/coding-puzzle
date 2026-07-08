package org.leetcode;
import java.util.HashMap;
import java.util.Iterator;
import java.util.Map;

public class ReverseWordsInAString {
//t h e   s k y   i s     b  l u  e
//0 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15
    public String reverseWords(String s) {
        String sentence = s.trim();
        Map<Integer,String> words = new HashMap<>();
        int left = 0;
        int right = sentence.length();
        int index = 0;
        String newString = "";

        for (int i = sentence.length() -1; i >= 0 ; i--){
           // System.out.println(" "+i + " "+sentence.charAt(i));
            if(sentence.charAt(i)!= 32){
                left = i;
            }else{
               // System.out.println("L "+left+" "+i+"  R "+right);
                if(right > left){
                    words.put(index,sentence.substring(left,right));
                    index++;
                }
                right = i;
            }
        }
        words.put(index,sentence.substring(left,right));

        Iterator<String> iterator = words.values().iterator();
        int flag = 0;
        while (iterator.hasNext()){
            if (flag == 0){
                newString+=iterator.next();
                flag = 1;
            }else{
                newString+=" "+iterator.next();
            }

        }


        return newString;
    }
}
