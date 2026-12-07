#!/usr/bin/env python3
"""0.9.29: catch a `//` comment that swallowed code on the same line (the 0.9.27 bugs #331/#332).
Flags lines where real code sits before the `//` and the comment text itself looks like code
(`key: value,` or `x = y;` or `a.b.c(…)`). Exit 1 when anything is found."""
import re, sys, pathlib
CODEY = re.compile(r"(?:===|!==|!=|\|\||&&|=>)|\b[A-Za-z_$][\w$]*\.(?!(?:js|css|html|kt|json|mjs)\b)[A-Za-z_$][\w$]*\s*(?:\(|=|,|;|\|\||\?)|\b(?:const|let|var|return)\s+[A-Za-z_$]")
def scan(path):
    bad = []
    for n, line in enumerate(open(path, encoding='utf-8', errors='ignore'), 1):
        s = line.rstrip('\n')
        i = 0; q = None; esc = False
        while i < len(s):
            c = s[i]
            if q:
                if esc: esc = False
                elif c == '\\': esc = True
                elif c == q: q = None
            elif c in '\'"`': q = c
            elif c == '/' and s[i:i+2] == '//' and (i == 0 or s[i-1] not in ':\\'):
                code, com = s[:i].strip(), s[i+2:]
                if code and code[-1] in ',;({' and CODEY.search(com): bad.append((path, n, com.strip()[:140]))
                break
            i += 1
    return bad
files = [p for a in sys.argv[1:] for p in (pathlib.Path(a).rglob('*.js') if pathlib.Path(a).is_dir() else [pathlib.Path(a)])]
out = [b for f in files for b in scan(f)]
for f, n, c in out: print(f'{f}:{n}: comment swallows code? // {c}')
sys.exit(1 if out else 0)
