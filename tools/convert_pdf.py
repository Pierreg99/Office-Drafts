"""Optional offline LibreOffice PDF export. Use trusted Office documents only."""
import argparse, pathlib, shutil, subprocess, tempfile
def convert(source, output):
    source=pathlib.Path(source).resolve(strict=True)
    output=pathlib.Path(output).resolve()
    if not source.is_file() or source.suffix.lower() not in {'.docx','.dotx','.odt','.ott','.xlsx','.xltx','.ods','.ots','.pptx','.potx','.odp','.otp'}:
        raise ValueError('unsupported file')
    exe=shutil.which('libreoffice') or shutil.which('soffice')
    if not exe: raise RuntimeError('LibreOffice executable not found')
    output.mkdir(parents=True,exist_ok=True)
    target=output/(source.stem+'.pdf')
    if target.exists(): raise FileExistsError(target)
    with tempfile.TemporaryDirectory() as work:
        root=pathlib.Path(work)
        run=subprocess.run([exe,'-env:UserInstallation='+ (root/'profile').as_uri(),'--headless','--convert-to','pdf','--outdir',str(root),str(source)],capture_output=True,text=True,timeout=90,check=True)
        generated=root/target.name
        if not generated.is_file(): raise RuntimeError(run.stdout+' '+run.stderr)
        with generated.open('rb') as f:
            if f.read(5)!=b'%PDF-': raise RuntimeError('not PDF')
        with target.open('xb') as f: 
            with generated.open('rb') as g: shutil.copyfileobj(g,f)
    return target
if __name__=='__main__':
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument('source');p.add_argument('output')
    a=p.parse_args();print(convert(a.source,a.output))
