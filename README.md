# Our Little Classroom

An offline teaching game about purity of heart. The player leads five children through Lesson 1 of *Teaching Children’s Classes, Grade 1* (Ruhi Institute, Book 3, pp. 69–72 and Drawing 1). The other 23 library entries offer discussion prompts and song links.

## Play

With a local copy of this repository, open `index.html` in a browser. The files under `src` and `media` must stay beside it. No account, service, or paid speech API is needed. If a browser restricts local multi-file pages, use the portable file below.

Choose **Start Lesson 1**. Tap a spot on the mirror to hear a child’s idea. After the prayer and song, the quotation is read aloud. Tap the underlined words, or try the quotation from memory.

During the story, five children move the paper props. No character represents ‘Abdu’l-Bahá. The buttons below the stage work at any point in the narration.

**Sharing** follows the classroom game on page 71. Choose **Watch the game** on the first lesson screen or open **Game** after the story. The 56-second captioned video shows the teacher laying out the challenge and five children finding space inside a car tire. For a class without a tire, the teacher suggests a small mat or towel. The dialogue and animation are original, with locally synthesized voices. To watch separately, use [the MP4](media/sharing.mp4) or open the game with `#sharing` at the end of its URL.

Choose **Play Sharing** to try it. **Watch video** reopens the movie, and **Quick demo** shows one way to arrange the five friends. Drag a child or tap a child and a place. With a keyboard, choose a child with Tab and Enter, move the target with the arrow keys and press Enter to place them. All ten feet must fit. The mat puzzle, Pearl Pairs and Rain Garden are separate bonus games.

Coloring comes after Sharing and has no narration. Pin a picture to the class wall and finish with a closing prayer. Progress and drawings are saved in the current browser when storage is available.

## Sound

- The short opening prayer uses the existing Eve recording in `media/29.mp3`. The story, other prayer and children’s parts use local speech voices with included fallback clips. Spoken lines may sound different across devices.
- The class chant and word timings come from the earlier classroom file. The [Ruhi Institute’s song collection](https://www.ruhi.org/en/songs-for-childrens-classes/) opens in a separate tab. The official recordings are not bundled.
- On the song screen, **Choose audio file** plays a recording from this device. When available, IndexedDB remembers the selected file for this browser. **Use class chant** removes the selection. No audio is uploaded. The timed word highlights apply only to the built-in chant.

## Make the portable HTML

Run `python build.py` in this directory with Python 3. It inlines media, scripts, styles, fonts and their licenses into one file. A custom output path can be passed as the first argument. Files selected in the browser are never added to the build.

## Check the game

With Python Playwright and Chromium installed, run `python tests/play.py` after building. To use an existing Chromium executable, set the `CHROMIUM` environment variable to its path. The tests exercise the lesson, local audio selection, touch and keyboard controls, the gallery and the bonus games.

## Sources

The course text, prayer, quotation, story, song material and drawing come from the supplied classroom and Book 3 materials. The mirror examples, children's comments, puppet controls and extra games are classroom additions. This is an independent family project. The artwork, speech and chant are carried forward from the earlier game, with new interactive diagrams and locally synthesized speech for the extra lines.
