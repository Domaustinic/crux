#!/bin/sh
# Checks every file's syntax and runs the logic tests in parallel. Exits 1 if anything fails.
cd "$(dirname "$0")/.." || exit 1
JSC=/System/Library/Frameworks/JavaScriptCore.framework/Versions/Current/Helpers/jsc
OUT=$("$JSC" tests/syntax.js -- js/*.js 2>&1; for i in 0 1 2 3 4 5; do "$JSC" -m tests/test.js -- "$i/6" 2>&1 & done; for t in import log trad clips; do "$JSC" -m tests/$t.js 2>&1 & done; wait)
[ "$(sed -n "s/^const VERSION = 'crux-\(.*\)';/\1/p" sw.js)" = "$(sed -n "s/^const VERSION = '\(.*\)';/\1/p" js/app.js)" ] || OUT="$OUT
FAIL: the version in sw.js and js/app.js differ"
echo "$OUT"
[ "$(echo "$OUT" | grep -c ' 0 failed')" = 10 ] && echo "$OUT" | grep -q 'syntax checked' && ! echo "$OUT" | grep -q FAIL
