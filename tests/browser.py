import os
import threading
from functools import partial
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from playwright.sync_api import sync_playwright
s=ThreadingHTTPServer(('127.0.0.1',0),partial(SimpleHTTPRequestHandler,directory='public'))
threading.Thread(target=s.serve_forever,daemon=True).start()
url=f'http://127.0.0.1:{s.server_port}/'
with sync_playwright() as p:
 for model in ('Pixel 7','iPhone 13'):
  opts=p.devices[model].copy();opts.pop('default_browser_type',None)
  browser=p.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH'),args=['--no-sandbox'])
  ctx=browser.new_context(**opts)
  page=ctx.new_page()
  errors=[]
  page.on('pageerror',lambda e:errors.append(str(e)))
  page.on('dialog',lambda e:e.accept())
  page.goto(url)
  page.wait_for_selector('h1')
  assert page.locator('.stat b').all_inner_texts()==['30','20','505']
  assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
  page.locator('#theme').click()
  theme=page.locator('html').get_attribute('data-theme')
  page.locator('#bigger').click()
  page.reload()
  assert page.locator('html').get_attribute('data-theme')==theme
  page.locator('[data-nav="lessons"]').click()
  assert page.locator('.chapter').count()==8
  page.locator('.chapter').first.click()
  page.get_by_role('button',name='Marcar como estudada e continuar').click()
  assert page.evaluate('JSON.parse(localStorage.getItem("minhacnh_completed"))').count(0)==1
  page.locator('[data-nav="signs"]').click()
  page.wait_for_selector('.sg-card')
  assert '225 resultados' in page.locator('#sg-count').inner_text()
  assert page.locator('.sg-card').count()==20
  filter_counts={'Regulamentação':57,'Advertência':73,'Indicação e serviços':95}
  for group,total in filter_counts.items():
   page.get_by_role('button',name=group,exact=True).click()
   assert str(total)+' resultados' in page.locator('#sg-count').inner_text()
  page.get_by_role('button',name='Todos',exact=True).click()
  page.get_by_role('button',name='Próxima',exact=True).click()
  assert 'página 2' in page.locator('#sg-count').inner_text()
  page.locator('#sg-search').fill('A41')
  assert page.locator('.sg-card').count()==1
  assert 'Cruz de Santo André' in page.locator('.sg-card').inner_text()
  page.locator('#sg-search').fill('PARE')
  assert 'R-1' in page.locator('.sg-card').first.inner_text()
  page.locator('#sg-search').fill('')
  page.get_by_role('button',name='Guia e manuais').click()
  assert page.locator('.sg-guide a').count()==9
  assert page.locator('.sg-diagram').count()==6
  page.get_by_role('button',name='Treinar',exact=True).click()
  page.get_by_role('button',name='Treinar 12 imagens').click()
  for i in range(12):
   assert page.locator('.sg-large img').evaluate('(e) => e.complete && e.naturalWidth > 0')
   page.locator('.option').first.click()
   assert page.locator('.note').is_visible()
   page.locator('#sg-next').click()
  assert 'de 12' in page.locator('main').inner_text()
  page.locator('#sg-again').click()
  page.get_by_role('button',name='Treinar situações da prova').click()
  assert 'Questão 1 de 9' in page.locator('main').inner_text()
  page.locator('[data-nav="quiz"]').click()
  page.get_by_role('button',name='Iniciar simulado').click()
  assert page.locator('#clock').is_visible()
  assert 'Questão 1 de 30' in page.locator('.questionhead').inner_text()
  for i in range(30):
   page.locator('.option').first.click()
   if i==0:
    page.reload()
    page.locator('[data-nav="quiz"]').click()
    page.get_by_role('button',name='Continuar de onde parei').click()
    assert page.locator('.option.selected').count()==1
   page.get_by_role('button',name='Finalizar' if i==29 else 'Próxima →').click()
  assert page.locator('.review').count()==30
  assert page.locator('.review ol li').count()==120
  page.locator('[data-nav="progress"]').click()
  assert 'Simulado completo' in page.locator('main').inner_text()
  assert page.get_by_role('button',name='Revisar agora').is_enabled()
  page.get_by_role('button',name='Revisar agora').click()
  page.locator('.option').first.click()
  assert page.locator('.note').is_visible()
  page.locator('[data-nav="quiz"]').click()
  page.locator('.chapter').first.click()
  page.locator('.option').last.click()
  assert page.locator('.note').is_visible()
  page.evaluate('navigator.serviceWorker.ready')
  assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
  ctx.set_offline(True)
  page.reload()
  assert page.get_by_role('heading',name='Vamos conquistar a sua CNH?').is_visible()
  page.locator('[data-nav="signs"]').click()
  page.wait_for_selector('.sg-card')
  assert '225 resultados' in page.locator('#sg-count').inner_text()
  assert not errors,errors
  print(model+': fluxo validado em Chromium, dispositivo emulado')
  browser.close()
