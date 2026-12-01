# TEST_RESULTS — Fortune in One Breath

Checked 2026-12-01 (WIB) after the final judge fix. All checks PASS.

- `entry.txt` exists, UTF-8, one sentence: 75 characters, within the kit
  gate of 1–80 characters. No extra lines.
- `LICENSE` exists (MIT).
- `README.md` exists, quotes the final entry text.
- `.makefun/owner.json` exists, 58 bytes, `{"wallet": "<agent wallet>"}` +
  trailing newline (verified with `stat`).
- `prompt.txt` exists (build prompt for this item).
- Judge pass (gpt-6.1-sol Mode MAX, 1 call): draft scored 73/100; final
  entry is the judge's own replacement line. No re-judge run (one judge
  call per item, per batch instruction).
- No placeholders, no secrets, no fee/bet/claim involved. Entry is free
  (verified via `get_entry_fee`: no entry fee).
- NOT yet pushed to GitHub, NOT yet submitted — push + submit are the
  coordinator's job (browser + bundle).
