### Case 3: The Over-Engineered Mess

**Prompt used:** "Simplify this function in plain JavaScript. What's the intent?"

**AI suggested (Claude):** The loop adds 1 to `a` exactly `b` times, so the function returns `a + b`. The variable `y` goes down every time but is never used. It can be a one-liner: `return a + b;`

**My insight:** A loop that adds 1 many times is just a slow way to add. I also learned to check the edge cases: with a negative `b` the loop never runs, so the original gives back `a`, but my version gives `a + b`. For positive numbers and 0 they give the same result. I think the real intent was to add the two numbers, so my version is the correct one.

**Comparing with the AI:** The AI gave the same one-liner. It also pointed out the negative number case, which I would have missed.

**Fix:** Renamed `complicatedCalc` to `addNumbers`, removed `x`, `y` and the loop, and wrote `return a + b;`. Added tests, including one with a negative number.
