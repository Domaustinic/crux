// Catches a file the browser would refuse to start. The logic tests never load js/app.js.
for (const f of arguments) {
  try { checkModuleSyntax(read(f)); } catch (e) { print(`FAIL ${f}: ${e}`); }
}
print('syntax checked');
