<p align="center">
  <a href="https://joha-stories.vercel.app"><img src="docs/images/home.webp" alt="Joha rides his donkey across the desert at sunset, reading a pop-up book." width="100%"></a>
</p>

<h1 align="center">Tales of Joha</h1>

<p align="center">
  A pop-up book you open in the browser.<br>
  Twenty-one old tales about the wisest fool in the Arab world, acted out by paper puppets.<br>
  In English, French and Arabic.
</p>

<p align="center">
  <a href="https://joha-stories.vercel.app"><b>Open the book</b></a>
</p>

<p align="center">
  <img src="docs/images/book.webp" alt="The book opens, a paper town stands up, Joha pulls the moon out of a well, and the page turns to the next tale." width="100%">
</p>

You may know him as Juha, Goha, Djeha or Nasreddin. He feeds his dinner to his coat, sells a house but keeps one nail
in the wall, and rescues the moon from a well.

Here each of his tales is a spread in a paper book. Turn the page and the town folds up out of it. Press **Next** and
the puppets play the next line. Nothing moves on until you do, so you read at your own pace.

## A few pages

<table>
  <tr>
    <td width="50%"><img src="docs/images/donkey.webp" alt="Joha and his son ride one small donkey past a water-seller."><br><b>Joha and the Donkey</b><br>Whoever rides it, somebody in town is unhappy.</td>
    <td width="50%"><img src="docs/images/key.webp" alt="A crowd searches the ground under a street lamp at night."><br><b>The Lost Key</b><br>He looks for it where the light is best.</td>
  </tr>
  <tr>
    <td><img src="docs/images/king.webp" alt="Joha stands before the king in a palace courtyard."><br><b>What Is a King Worth?</b><br>The king asks for his price. Joha gives an honest one.</td>
    <td><img src="docs/images/fish.webp" alt="Joha shows his wife a fish at the harbour."><br><b>The Fish Joha Caught</b><br>“Throw it!” he tells the fishmonger.</td>
  </tr>
  <tr>
    <td><img src="docs/images/candle.webp" alt="Joha and his friends argue beside a snowy mountain."><br><b>Dinner over a Candle</b><br>A night in the snow, a bet, and a very high pot.</td>
    <td><img src="docs/images/door.webp" alt="Joha carries his front door to the village fair."><br><b>Guard the Door!</b><br>He was told not to leave the door, so he takes it along.</td>
  </tr>
</table>

## Three languages

Every tale is written in all three. In Arabic the interface reads from right to left.

<p align="center">
  <img src="docs/images/arabic.webp" alt="The Pot That Gave Birth, read in Arabic." width="100%">
</p>

## Run it

You need Node 20.19 or newer in the 20 line, or 22.12 and up.

```bash
git clone https://github.com/sel-hamr/joha-stories.git
cd joha-stories
npm install
npm run dev
```

Then open <http://localhost:5173>. `npm run build` writes the finished site to `dist`.

## Reading the book

| To | Do this |
|---|---|
| Play the next or previous line | **Next** and **Back**, or <kbd>→</kbd> <kbd>←</kbd> |
| Turn the page | Drag the paper, or <kbd>Page Down</kbd> <kbd>Page Up</kbd> |
| Look around | Drag the table, or hold <kbd>Shift</kbd> and drag |
| Zoom | Mouse wheel |
| Jump to any tale | **All tales** |

Paper sounds are off until you turn them on from the toolbar.

## How it is made

The book is a [three.js](https://threejs.org) scene inside a React app. It loads no 3D models and no image files: the
paper, the puppets, the ink on the pages and the painted skies are all drawn in code when the book opens. The sounds
are made in code too.

Each tale lives in one file that says what stands on the page, what everyone does on each line, and how the ground and
sky are painted:

```text
src/
  story.ts         the words in English (story.fr.ts and story.ar.ts beside it)
  stage/tales/     one file per tale
  stage/           the book, the puppets, the light and the acting
  home/            the home page
  paper/           the papercraft toolkit
```

To add a tale, write its file in `src/stage/tales`, list it in `index.js` there, and give it words in the three story
files.

## Credits

The paper look is built on [papercraft](https://github.com/xikhar/papercraft) by xikhar (MIT, see
[`src/paper/LICENSE`](src/paper/LICENSE)). The tales are traditional, retold here for a pop-up book.
Made by [sel-hamr](https://github.com/sel-hamr).
