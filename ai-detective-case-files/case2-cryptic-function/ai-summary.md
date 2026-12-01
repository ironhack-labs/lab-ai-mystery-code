### Case 2: The Cryptic Function

**Prompt used:** "Explain this function step-by-step and suggest better variable names."

**AI suggested (Claude):** It checks if a text is a palindrome: it splits it into letters, reverses them, joins them again and compares with the original. Better names: `isPalindrome` for the function and `word` for the parameter. Use `===` instead of `==`.

**My insight:** The function and its parameter were both called `q`, so it was really hard to read. Everything was on one line, so I couldn't see the steps. Once I put each step on its own line with a clear name, it was easy to follow. I also learned it checks capital letters too, so "Level" is not a palindrome for this function.

**Fix:** Renamed the function and the variable, split the chain into 3 steps with their own variables, used `===`, added comments and tests.
