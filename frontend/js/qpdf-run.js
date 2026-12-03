/* Executa o CLI do qpdf (WASM) no navegador.
   window.runQpdf(args, {name:Uint8Array}, outName) -> {code, err, out, result}. */
(function () {
  window.runQpdf = async function (args, files, outName) {
    if (typeof Module !== 'function') throw new Error('qpdf-not-loaded');
    const err = [], out = [];
    const inst = await Module({
      locateFile: (p) => p.endsWith('.wasm') ? new URL('../js/vendor/qpdf.wasm', document.baseURI).href : p,
      noInitialRun: true,
      print: (s) => out.push(s),
      printErr: (s) => err.push(s),
    });
    const FS = inst.FS || inst;
    const writeFile = (FS.writeFile ? FS.writeFile.bind(FS) : inst.writeFile);
    const readFile = (FS.readFile ? FS.readFile.bind(FS) : inst.readFile);
    for (const name in files) writeFile(name, files[name]);
    let code = 0;
    try { code = inst.callMain(args); } catch (e) { code = (e && e.status != null) ? e.status : 1; }
    let result = null;
    if (outName) { try { result = readFile(outName); } catch (e) { result = null; } }
    return { code: code || 0, err: err.join('\n'), out: out.join('\n'), result };
  };
})();
