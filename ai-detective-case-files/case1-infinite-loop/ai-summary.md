### Case 1: Infinite Loop

**Prompt used:** "What's wrong with this JS loop? Explain and fix it."

**AI suggested (Claude):** Add `i++` at the end of the loop, so it moves to the next item.

**My insight:** The function was checking if the array has an even number, but `i` was always 0. If the first number was odd, it checked that same number forever and the browser froze. If the first number was even, it worked by luck, so the bug was easy to miss.

**Fix:** Added `i++`, renamed `mystery1` to `hasEvenNumber` and `arr` to `numbers`, and wrote a comment for each step. Tested with 4 arrays (one with an even number, one without, one with only an even number, and an empty one).
