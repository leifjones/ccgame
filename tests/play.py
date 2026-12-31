"""End-to-end smoke checks. Run with python tests/play.py [path-to-build]."""
from pathlib import Path
import os
import sys
from collections import defaultdict
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
default = ROOT / 'Our-Little-Classroom-Purity-of-Heart.html'
source = Path(sys.argv[1]) if len(sys.argv) > 1 else default
url = sys.argv[1] if len(sys.argv)>1 and sys.argv[1].startswith("http://localhost") else source.resolve().as_uri()
errors = []
def watch(t):
    t.on('response', lambda r: errors.append((r.status,r.url[:100])) if r.status>=400 else None)
    t.on('pageerror', lambda error: errors.append(str(error)))
    t.set_default_timeout(8500)
    t.goto(url)
    t.wait_for_function("typeof begin==='function'")
    t.evaluate('document.fonts.ready')

def desktop(b):
    t=b.new_page(viewport={'width':1280,'height':800})
    watch(t)
    t.evaluate("Object.defineProperty(synth,'getVoices',{value:()=>[]})")
    ev, click, wait = t.evaluate, t.click, t.wait_for_function
    click('#start')
    assert ev("current===1 && document.querySelectorAll('.cast .avatar').length===5")
    for k in range(3):
        click(f'[data-spotlight="{k}"]')
    assert ev("document.getElementById('mirror').classList.contains('clear')")
    click('#openBook')
    t.get_by_role('button',name='Listen to Eve').click()
    wait('voice.duration>6 && voice.duration<8 && !voice.paused')
    assert ev("!run.native && document.querySelectorAll('.spoken').length===17")
    ev("voice.currentTime=voice.duration-.15")
    click('#forward')
    wait('song.duration>24 && !song.paused')
    wait("document.querySelector('.hot')")
    t.set_input_files('#localSong',ROOT/'media/29.mp3')
    wait('song.duration<8 && !song.paused')
    wait("document.getElementById('fileMsg').textContent.includes('Remembered')")
    assert ev("!document.querySelector('.hot')")
    t.reload()
    click('#start')
    wait("song.duration<8 && !song.paused")
    click('#forgetTrack')
    wait("song.duration>24")
    click('#forward')
    assert ev("current===4 && run.items[0][1]===quote && run.base===3 && song.paused && !$('paper')")
    for i in range(5):
        click(f'[data-word="{i}"]')
        assert ev("document.getElementById('ask').textContent.includes('asks')")
        assert ev('run.base')==40+2*i and ev('run.items.length')==2
    click('#recallBtn')
    assert t.locator('.covered').count()==5
    for i in range(5): click(f'[data-word="{i}"]')
    assert t.locator('.covered').count()==0
    t.get_by_role('button',name='Puppet story').click()
    assert ev('run.base===8 && run.items.length===15')
    click('#playpause')
    for i in range(4): click(f'[data-prop="{i}"]')
    wait("document.querySelector('#waterFill.empty')")
    click('[data-prop="4"]')
    wait("!document.querySelector('#waterFill.empty')")
    ev('run.i=8;playLine()')
    wait("document.querySelector('#waterFill.empty')")
    ev('run.i=10;playLine()')
    wait("!document.querySelector('#waterFill.empty')")
    ev('run.i=14;playLine()')
    click('#following')
    click('#forward')
    assert ev("current===6 && !run && voice.paused")
    wait("sharingFilm.duration>55 && sharingFilm.currentTime>0 && !sharingFilm.paused")
    click('#filmToggle')
    assert ev("sharingFilm.paused")
    click('#sound')
    assert ev("sharingFilm.muted && save.muted")
    click('#sound')
    click('#filmToggle')
    click('header .navbtn')
    assert ev("sharingFilm.paused")
    t.get_by_text('Stay in class',exact=True).click()
    wait("!sharingFilm.paused")
    ev("sharingFilm.currentTime=sharingFilm.duration-.25")
    wait("sharingFilm.ended && filmPrompt.textContent.includes('Your turn')")
    click('#filmReplay')
    wait("sharingFilm.currentTime<3 && !sharingFilm.paused")
    ev("window.oldVideo=sharingFilm")
    click('#tryIt')
    assert ev("oldVideo.paused && !oldVideo.hasAttribute('src') && !document.querySelector('video')")
    assert t.text_content('#modeLabel')=='Your turn'
    click('#showIt')
    wait("document.getElementById('countFit').textContent==='5 of 5 inside'",timeout=13000)
    click('#tryIt')
    t.wait_for_timeout(500)
    field=t.locator('#field>svg').bounding_box()
    def goal(x,y):
        return field['x']+x*field['width']/600,field['y']+y*field['height']/440
    t.mouse.click(*goal(20,25))
    assert 'both feet' in t.inner_text('#hintText')
    for k,(x,y) in enumerate(ev('demoPlaces')):
        if k==0:
            pos=t.locator('[data-player="0"]').bounding_box()
            t.mouse.move(pos['x']+pos['width']/2,pos['y']+pos['height']/2)
            t.mouse.down()
            t.mouse.move(*goal(x,y),steps=7)
            t.mouse.up()
        else:
            t.mouse.click(*goal(x,y))
        t.wait_for_timeout(380)
        assert t.inner_text('#countFit')==f'{k+1} of 5 inside', (k,t.inner_text('#hintText'))
    click('#toColor')
    wait('paint.onpointerdown!=null')
    assert ev("current===7 && !run && voice.paused && song.paused")
    click('[data-tool="drop"]')
    t.locator('#paper').click(position={'x':10,'y':10})
    wait('save.sketch && undo.length===1')
    click('#undo')
    click('#redo')
    click('#doneDrawing')
    wait("save.drawings.length===6")
    t.get_by_role('button',name='Closing prayer',exact=True).click()
    wait("current===8 && voice.duration>0")
    ev('run.i=run.items.length;playLine()')
    click('#forward')
    assert ev('save.finished && !save.progress && !run')
    ev('catalog()')
    assert t.locator('.lesson').count()==24
    for i in range(24):
        ev(f'preview({i})')
        assert 'ruhi.org' in t.locator('dialog a').get_attribute('href')
        ev('modal.close()')
    for s in ['matPuzzle()','pairs()','garden()','circleGame(false)']:
        ev('games()')
        assert t.locator('.gameCard').count()==4
        ev(s)
        assert ev("!current && !save.progress")
    t.close()
    print('Desktop lesson, narration, song import, gallery, previews and minigames passed.')

def mobile(b):
    t=b.new_page(viewport={'width':360,'height':780},has_touch=True)
    watch(t)
    t.tap('#start')
    assert t.evaluate("watchGame.getBoundingClientRect().bottom < innerHeight")
    t.tap('#watchGame')
    t.wait_for_function("sharingFilm.currentTime>0 && !sharingFilm.paused")
    assert t.evaluate("current===6 && save.progress===6")
    for n in range(1,9):
        t.evaluate(f'openPart({n})')
        assert t.evaluate('document.documentElement.scrollWidth<=innerWidth'),n
    t.evaluate('circleGame(false)')
    t.tap('#tryIt')
    t.wait_for_timeout(370)
    field=t.locator('#field>svg').bounding_box()
    for k,(x,y) in enumerate(t.evaluate('demoPlaces')):
        t.touchscreen.tap(field['x']+x*field['width']/600,field['y']+y*field['height']/440)
        t.wait_for_timeout(400)
        assert t.inner_text('#countFit')==f'{k+1} of 5 inside', (k,t.inner_text('#hintText'))
    t.tap('#tryIt')
    t.keyboard.press('ArrowUp')
    t.keyboard.press('Enter')
    assert t.inner_text('#countFit')=='1 of 5 inside'
    t.close()
    print('Small screen sizing, touch and keyboard passed.')

def bonuses(b):
    t=b.new_page()
    watch(t)
    t.set_default_timeout(12000)
    t.locator('#playgames').click()
    assert t.locator('.gameCard').count()==4
    t.locator('.gameCard').nth(1).click()
    def win():
        for i in range(5):
            t.locator('#hint').click()
            assert t.locator('.hint').count()==2, t.locator('#matHelp').inner_text()
            t.locator('.hint').first.click()
        assert '5 of' in t.locator('#filledCount').inner_text()
    t.locator('.friend').nth(2).drag_to(t.locator('[data-spot="1"]'))
    assert '1 of' in t.locator('#filledCount').inner_text()
    t.locator('#matundo').click()
    assert '0 of' in t.locator('#filledCount').inner_text()
    for r in range(3):
        if r:t.locator('#nextMat').click()
        win()
    print('3 mat puzzles + drag + undo OK',flush=True)
    t.get_by_text("Play another game",exact=True).click()
    t.locator('.gameCard').nth(2).click()
    pairs=defaultdict(list)
    for i,c in enumerate(t.locator('.tile .face').all()):pairs[c.get_attribute('class')].append(i)
    a=list(pairs.values())
    t.locator('.tile').nth(a[0][0]).click()
    t.locator('.tile').nth(a[1][1]).click()
    t.wait_for_timeout(1110)
    assert t.locator('.tile.exposed').count()==0
    for p in a:
        for i in p: t.locator('.tile').nth(i).click()
    assert t.locator('.tile.found').count()==12
    print('Pairs OK',flush=True)
    t.get_by_text('Minigames',exact=True).click()
    t.locator('.gameCard').nth(3).click()
    for i in range(3):t.locator('#thunder').click()
    for i in range(5):
        bb=t.locator('#sky').bounding_box()
        t.mouse.move(bb['x']+bb['width']*(.10+.2*i),bb['y']+bb['height']*.52);t.mouse.down()
        t.wait_for_function('i=>storm.amt[i]>=1',arg=i)
        t.mouse.up()
    assert t.evaluate('storm.over')
    print('Rain OK',flush=True)
    t.get_by_text('Minigames',exact=True).click()
    t.close()

with sync_playwright() as p:
    b=p.chromium.launch(executable_path=os.environ.get("CHROMIUM"),args=['--autoplay-policy=no-user-gesture-required'])
    try:
        desktop(b)
        mobile(b)
        bonuses(b)
    finally:
        print('Page errors',errors)
        b.close()
    assert not errors,errors
