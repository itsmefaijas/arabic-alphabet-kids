# Arabic Alphabet for Kids

A bright, simple way for children to learn the 28 Arabic letters (الحروف العربية). Each letter has its name, its sound, a picture word and its four shapes (alone, start, middle, end). Children can trace letters with a finger and play three short games. Free, offline and without ads.

**Live demo:** https://itsmefaijas.github.io/arabic-alphabet-kids/

## What's inside

- **Learn:** tap a letter to hear it, see a picture word (أسد 🦁, بطة 🦆 …) and the letter's four shapes; letters that never join forward are pointed out
- **Trace:** a big grey letter to draw over with a finger, mouse or pen
- **Play:** "Which letter does it start with?", "Find the letter from its shape" and "Listen and find", with stars, limited to the first 7, 14 or all 28 letters

The four shapes are drawn with zero-width joiners, so every device shows the real letter forms from its own Arabic font.

## Use the data

```js
const Letters = require('./letters.js');
Letters.forms('ب'); // { isolated: 'ب', initial: 'ب‍', medial: '‍ب‍', final: '‍ب' }
```

## Run locally

Open `index.html`. Tests: `node --test`.

## License

MIT © Faijas Thacharakkal
