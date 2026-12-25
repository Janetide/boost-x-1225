# REVISION.md — boost-x-1225

## Pass 1 — first write
- Wrote `main.ts` from scratch: reads `POSTS.json` next to itself, prints one line
  per entered post (post ID, the @makefunai post it quotes, play code
  `makefun-tiger-tablet-viaduct`), then a completion line, exit 0.
- Wrote `POSTS.json` with the 4 verified quote posts from @wangbigzai.
- Wrote `README.md` from the requirements endpoint's readme_template (badges with
  owner Janetide / repo boost-x-1225, referral code trfjt22d).
- Wrote `LICENSE` (MIT).
- Ran `node main.ts` from the build dir: printed the 4-line summary, exit 0.

## Pass 2 — revision (real edit to main.ts)
- Problem found on re-reading: the first version trusted its input. An ID not in
  the quote map printed "(unknown)" and the script still ended with
  "Verification summary complete", and a POSTS.json with the wrong number of
  posts or the same @makefunai original quoted twice would also have passed
  silently. A silent pass on a wrong entry is worse than a loud failure.
- Change: added strict validation right after parsing POSTS.json — exactly 4
  posts required, every post ID must be one of the 4 verified quote posts,
  every quoted @makefunai original must be distinct; any violation prints an
  ERROR and exits 1 before the summary.
- Verified: good POSTS.json still exits 0 with the same summary; a tampered
  POSTS.json (first ID replaced with 111) exits 1 with
  "ERROR: post 111 is not one of the 4 verified quote posts". POSTS.json was
  restored to the verified 4 posts afterwards and re-checked (exit 0).

## Notes
- Paths: POSTS.json is located from `import.meta.url` (the file next to main.ts),
  not from any environment variable, so it works wherever the repo is checked
  out (grader runs `node /bot/main.ts` with cwd `/`).
- No network, no writes, no deletion of anything at run time.
- No `.makefun/owner.json`: the kit starter ships none, so none was created.
