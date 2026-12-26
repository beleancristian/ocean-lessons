# Coborârea în ocean

"The Descent into the Ocean" is a marine biology course for children around eight, in Romanian. They take a submarine from the surface to the Mariana Trench, one short lesson at a time.

<table>
  <tr>
    <td align="center"><b>The path</b><br><img src="docs/path.jpg" width="205" alt="The path"></td>
    <td align="center"><b>Read</b><br><img src="docs/lesson.jpg" width="205" alt="Read"></td>
    <td align="center"><b>Answer</b><br><img src="docs/question.jpg" width="205" alt="Answer"></td>
    <td align="center"><b>Catalog</b><br><img src="docs/catalog.jpg" width="205" alt="Catalog"></td>
  </tr>
</table>

## How it teaches

- **60 lessons in 6 zones.** The child reads a little, then answers without seeing the text.
- **Reviews return** after 1, 3, 7, 16 and 35 days.
- **24 short films** open along the way.
- **35 animals** enter the child's catalog as they are found.
- **A test closes each zone,** and a printable diploma closes the course.
- **Drawings compare sizes** with the child, so numbers mean something.

## Run it

```bash
python -m http.server 8000
```

Open `http://localhost:8000`. On your own computer the access code is skipped and progress stays in the browser. The live version uses a small server for access codes and syncing, which is not included.

There is no build step and no framework. Lessons are in `continut/`, drawings in `desene/` and films in `video/`. `python -X utf8 _teste/verifica.py` checks the lesson structure. The drawings, narration and films were made with AI tools.

## License

Code under MIT. Lessons, texts and images under CC BY-NC-SA 4.0. Details in [LICENSE-CONTENT.md](LICENSE-CONTENT.md).

## Author

Designed by [Cristian Belean](https://cristianbelean.ro) and built with Claude Code and Codex.
