# Testimonials

All of them live in `src/testimonials.js`. The home page block stays hidden until real ones arrive:
three text testimonials in a language, or at least one video. Only add them with the learner's permission.

## Text

Add `{ name, role, city, text }` (and optionally `photo`) to `TESTIMONIALS.en`, `.ru` and `.uz`.

## Video (1 to 4)

1. Vertical clip, under 60 seconds.
2. `scripts/video-testimonial.sh path/to/clip.mov dilnoza` makes `public/videos/dilnoza.mp4`
   (720×1280, about 5 MB a minute) and the poster `dilnoza.jpg`.
3. Add subtitles as WebVTT: `public/videos/dilnoza.en.vtt`, `.ru.vtt`, `.uz.vtt`:

   ```
   WEBVTT

   00:00.000 --> 00:03.500
   I used to forget half the words in my notebook.
   ```
4. Add `{ name: "Dilnoza", role: "IELTS student", city: "Tashkent", file: "dilnoza", subs: ["en", "ru", "uz"] }`
   to `VIDEO_TESTIMONIALS`.

Videos never play by themselves and nothing downloads until someone presses play. Subtitles in the page's
language are on by default.
