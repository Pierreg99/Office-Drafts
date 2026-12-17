"""Optional browser regression: run with local Chromium and Python Playwright."""
from pathlib import Path
import tempfile, subprocess, sys, time, urllib.request, zipfile, shutil
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[1]
def main():
    import socket
    with socket.socket() as s:
        s.bind(('127.0.0.1',0));port=s.getsockname()[1]
    url=f'http://127.0.0.1:{port}/studio/'
    server=subprocess.Popen([sys.executable,'-m','http.server',str(port),'--bind','127.0.0.1'],cwd=ROOT,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
    try:
        for i in range(50):
            try:
                urllib.request.urlopen(url,timeout=.2).close();break
            except OSError: time.sleep(.1)
        with sync_playwright() as p, tempfile.TemporaryDirectory() as tmp:
            executable=shutil.which('chromium') or shutil.which('chromium-browser')
            browser=p.chromium.launch(executable_path=executable)
            page=browser.new_page(accept_downloads=True)
            page.goto(url);page.locator('[data-family]').first.wait_for()
            assert page.locator('[data-family]').count()==200
            page.locator('#search').fill('Lebenslauf')
            assert page.locator('[data-family]').count()==1
            card=page.locator('[data-family="cv"]');card.get_by_role('button',name='☆ Favorit',exact=True).click()
            page.reload();page.locator('#favoritesOnly').check()
            assert page.locator('[data-family]').count()==1
            page.locator('#preview').get_by_label('Titel / Title').fill('My edited CV')
            assert page.locator('.paper h3').inner_text()=='My edited CV'
            page.reload();page.locator('#favoritesOnly').check()
            assert page.locator('.paper h3').inner_text()=='My edited CV'
            first=page.locator('.block').nth(0).locator('span').inner_text()
            second=page.locator('.block').nth(1).locator('span').inner_text()
            page.locator('.block').nth(0).drag_to(page.locator('.block').nth(1))
            assert page.locator('.block').nth(0).locator('span').inner_text()==second
            page.reload();page.locator('#favoritesOnly').check()
            assert page.locator('.block').nth(0).locator('span').inner_text()==second
            with page.expect_download() as form: page.locator('#preview').get_by_role('button',name='PDF-Formular',exact=True).click()
            ft=Path(tmp)/'form.pdf';form.value.save_as(ft);assert b'/AcroForm' in ft.read_bytes()
            with page.expect_download() as d: page.locator('#preview').get_by_role('button',name='DOCX',exact=True).click()
            target=Path(tmp)/'cv.docx';d.value.save_as(target)
            with zipfile.ZipFile(target) as z:
                assert b'My edited CV' in z.read('word/document.xml')
            page.locator('#favoritesOnly').uncheck();page.locator('#search').fill('Monatsbudget')
            page.locator('#preview').get_by_label('Plan',exact=True).first.fill('100')
            page.locator('#preview').get_by_label('Ist',exact=True).first.fill('80')
            assert page.locator('.paper td').nth(3).inner_text()=='20'
            page.emulate_media(media='print');assert not page.locator('.filters').is_visible()
            page.pdf(path=str(Path(tmp)/'preview.pdf'));assert (Path(tmp)/'preview.pdf').read_bytes().startswith(b'%PDF')
            browser.close()
        print('PASS browser gallery/search/favorites/edit/export/calculation/print')
    finally:
        server.terminate();server.wait(timeout=5)
if __name__=='__main__':main()
