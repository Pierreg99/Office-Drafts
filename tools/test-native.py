"""Optional native LibreOffice Calc regression; run with system Python + python3-uno."""
import pathlib, subprocess, tempfile, time, socket, uno, sys
from com.sun.star.beans import PropertyValue
root=pathlib.Path(sys.argv[1] if len(sys.argv)>1 else 'native-samples').resolve()
with socket.socket() as s:
    s.bind(('127.0.0.1',0));port=s.getsockname()[1]
with tempfile.TemporaryDirectory() as work:
    prof=pathlib.Path(work)/'profile'
    p=subprocess.Popen(['libreoffice','-env:UserInstallation='+prof.as_uri(),'--headless',f'--accept=socket,host=127.0.0.1,port={port};urp;StarOffice.ComponentContext','--norestore','--nodefault','--nofirststartwizard'],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
    try:
        local=uno.getComponentContext();res=local.ServiceManager.createInstanceWithContext('com.sun.star.bridge.UnoUrlResolver',local)
        for i in range(60):
            try:ctx=res.resolve(f'uno:socket,host=127.0.0.1,port={port};urp;StarOffice.ComponentContext');break
            except Exception:time.sleep(.15)
        else:raise RuntimeError('UNO connection failed')
        desktop=ctx.ServiceManager.createInstanceWithContext('com.sun.star.frame.Desktop',ctx)
        hidden=PropertyValue();hidden.Name='Hidden';hidden.Value=True
        for name,input_addr,output_addr,before,after,new,total_addr,total_before,total_after in [
          ('monthly-budget-de-forest-edited.xlsx','B4','D4',20,120,200,'D8',86,186),
          ('invoice-items-en-ink-edited.ods','B2','D2',14,20,10,'D6',124,130)]:
            doc=desktop.loadComponentFromURL((root/name).as_uri(),'_blank',0,(hidden,));assert doc is not None
            try:
                sh=doc.Sheets.getByIndex(0);get=lambda a:sh.getCellRangeByName(a)
                doc.calculateAll();print(name,'formula',get(output_addr).getFormula(),'before',get(output_addr).getValue(),'total',get(total_addr).getValue(),flush=True)
                assert get(output_addr).getValue()==before and get(total_addr).getValue()==total_before
                get(input_addr).setValue(new);doc.calculateAll();print('after',get(output_addr).getValue(),'total',get(total_addr).getValue(),flush=True)
                assert get(output_addr).getValue()==after and get(total_addr).getValue()==total_after
            finally:doc.close(True)
        desktop.terminate()
    finally:
        if p.poll() is None:p.terminate()
        p.wait(timeout=10)
