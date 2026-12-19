import { createRoot } from 'react-dom/client';
import '@fontsource-variable/outfit';
import '@fontsource-variable/readex-pro';
import '@fontsource/lalezar/400.css';
import '@fontsource/rakkas/400.css';
import { Root } from "./Root";
import './styles.css';

// The paper world draws its speech bubbles onto canvas textures, which never re-render when a web font arrives late,
// so wait (briefly) for Outfit before building it. Lalezar and Rakkas are the home page's poster letters. Falls through after 1.5s so a slow network never blocks the page.
const fontsReady = Promise.race([
  Promise.all(['500 16px "Outfit Variable"', '600 16px "Outfit Variable"', '400 16px Lalezar', '400 16px Rakkas'].map((f) => document.fonts.load(f))),
  new Promise((r) => setTimeout(r, 1500)),
]).catch(() => {});

// No StrictMode: its double effect run would build the whole paper world twice in development.
fontsReady.then(() => createRoot(document.getElementById('root')!).render(<Root />));
