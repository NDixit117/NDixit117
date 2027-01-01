[← Nikhil Dixit](https://github.com/NDixit117)

# Echo

**“How much of a journey survives the journey home?”**

<a href="https://ndixit117.github.io/NDixit117/#echo"><picture><source media="(prefers-reduced-motion:reduce)" srcset="../docs/art/show-echo.webp"><source type="image/avif" srcset="../docs/echo.avif"><img src="../docs/art/show-echo.webp" width="600" alt="Someone talks about a tea shop, a rickshaw and a fruit cart, and the sound runs along a pink thread into a phone. The thread comes out as handwriting on a page, with photos. The pages fly into a blue book called The trip. It opens, and the whole street stands up out of it."></picture></a>

## The problem

People come back from a trip with a full head. By the time they write it down, most of it is gone.

## What I built

An app that lets you say what you see while you’re still looking at it. Back home, the trip becomes a book.

## How it works

1. You talk, take a photo or type a line.
2. It works without a signal, and sends everything once there is one.
3. The recordings become text, AI puts the notes in order, and you turn the pages.

## What I learned

A report gets filed. A story gets read.

## Built with

- **Kotlin**: the Android app
- **Gemini**: turns voice into text, and puts it in order
- **Google Speech-to-Text**: knows when each word was said
- **Python and Flask**: the website, and the book
- **Postgres**: keeps the records
