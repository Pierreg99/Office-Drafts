"""Offline structural and reproducibility checks. No office application or network."""
from pathlib import Path
import tempfile, subprocess, zipfile, xml.etree.ElementTree as ET
ROOT=Path(__file__).resolve().parents[1]
P=ROOT/'templates'
EXPECTED={'docx','dotx','xlsx','xltx','pptx','potx','odt','ott','ods','ots','odp','otp'}
ODF={'odt':'text','ott':'text-template','ods':'spreadsheet','ots':'spreadsheet-template','odp':'presentation','otp':'presentation-template'}
CT={'docx':'wordprocessingml.document','dotx':'wordprocessingml.template','xlsx':'spreadsheetml.sheet','xltx':'spreadsheetml.template','pptx':'presentationml.presentation','potx':'presentationml.template'}
files=sorted(p for p in P.rglob('*') if p.is_file())
assert len(files)==12 and {p.suffix[1:] for p in files}==EXPECTED
for path in files:
    ext=path.suffix[1:]
    with zipfile.ZipFile(path) as z:
        assert z.testzip() is None, path
        assert len(z.namelist())==len(set(z.namelist())), path
        for n in z.namelist():
            assert not n.startswith('/') and '..' not in n.split('/'), n
            if n.endswith(('.xml','.rels')): ET.fromstring(z.read(n))
            assert 'vbaProject' not in n
        if ext in ODF:
            assert z.infolist()[0].filename=='mimetype'
            assert z.infolist()[0].compress_type==zipfile.ZIP_STORED
            assert z.read('mimetype').decode()=='application/vnd.oasis.opendocument.'+ODF[ext]
            manifest=ET.fromstring(z.read('META-INF/manifest.xml'))
            ns={'m':'urn:oasis:names:tc:opendocument:xmlns:manifest:1.0'}
            assert manifest.find("m:file-entry[@m:full-path='/']",ns).get('{'+ns['m']+'}media-type')==z.read('mimetype').decode()
        else:
            assert ('application/vnd.openxmlformats-officedocument.'+CT[ext]+'.main+xml').encode() in z.read('[Content_Types].xml')
            for n in z.namelist():
                if n.endswith('.rels'):
                    for rel in ET.fromstring(z.read(n)):
                        assert rel.get('TargetMode')!='External'
                        import posixpath
                        base=posixpath.dirname(posixpath.dirname(n))
                        target=posixpath.normpath(posixpath.join(base,rel.get('Target')))
                        assert target in z.namelist(),(n,target)
        if ext in ('xlsx','xltx'):
            ns={'s':'http://schemas.openxmlformats.org/spreadsheetml/2006/main'}
            fs=ET.fromstring(z.read('xl/worksheets/sheet1.xml')).findall('.//s:f',ns)
            assert [f.text for f in fs]==[f'B{i}-C{i}' for i in range(4,8)]+[f'SUM({c}4:{c}7)' for c in 'BCD']
        if ext in ('ods','ots'):
            ns={'t':'urn:oasis:names:tc:opendocument:xmlns:table:1.0'}
            fs=[c.get('{'+ns['t']+'}formula') for c in ET.fromstring(z.read('content.xml')).findall('.//t:table-cell',ns)]
            assert [f for f in fs if f]==[f'of:=[.B{i}]-[.C{i}]' for i in range(2,6)]+[f'of:=SUM([.{c}2:.{c}5])' for c in 'BCD']
    print('PASS',path.relative_to(ROOT))
with tempfile.TemporaryDirectory() as tmp:
    subprocess.run(['node',str(ROOT/'tools/build.mjs'),tmp],check=True,capture_output=True)
    for p in files:
        assert p.read_bytes()==(Path(tmp)/p.relative_to(ROOT)).read_bytes(),p
print('PASS reproducible generation: 12 files')
