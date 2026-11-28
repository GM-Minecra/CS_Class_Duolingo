# 🐧 kernel.quest

A study game for **Computer Science, Topics 1-3 (Data Representation, Data Transmission and Hardware)** that lives entirely inside a fake Linux terminal.
No menus, no buttons: you browse with `ls` and `cd`, and run a lesson like a shell script.

```text
❯ ls
topic1-data-representation  topic2-data-transmission  bonus  README.md
❯ cd topic1-data-representation/01-number-systems
❯ ls
01-registers-overflow.sh  02-two-s-complement-shifts.sh
❯ ./01-registers-overflow.sh
```

## Commands

| command | what it does |
|---|---|
| `next` | start your next lesson |
| `run N` | start lesson N (number or name) from anywhere |
| `lessons` | numbered list of every lesson |
| `ls [-l] [-a]` | list folders and lessons (`-l` shows your stars) |
| `cd FOLDER` | change folder (`cd ..`, `cd ~`, `cd -`) |
| `pwd` | print the working directory |
| `cat FILE` | read a file or a lesson's info |
| `tree` | the whole folder tree |
| `./SCRIPT.sh` | run a lesson (`bash SCRIPT.sh` works too) |
| `clear` / Ctrl+L | clear the screen |
| `neofetch` | your profile: rank, uptime (streak), packages |
| `pacman -Q` | your achievements |
| `theme [name]` | Catppuccin Latte/Mocha, Gruvbox, Nord, Dracula |
| `history`, `help`, `exit` | what you expect |

Tab completes names, ↑/↓ browse history, and clicking a name in `ls` pastes it into the prompt.
Inside a lesson, type the number of a multiple-choice option or type your answer; use `;` between blanks.
`exit` or Ctrl+C leaves a lesson. Try typing `sudo` as an answer. 😉

## Always-visible progress

A `neofetch` panel is pinned on the right (on top on phones) with your rank, XP, stars and every lesson with its status.
Click any lesson in it to run it. **Tab** completes names (and cycles a menu when there are several matches),
the grey text is a suggestion you accept with Tab or →, and `cd num` style shortcuts work on unique name fragments.

## Prompt

The prompt is a two-line powerlevel10k-style prompt (OS icon, home/path, ✔ or ✘ exit code, miniconda3, live clock, dotted filler and a gold cursor), and the shell speaks zsh (`zsh: command not found: …`). `neofetch` shows your rank, XP, stars and per-topic progress bars. The default `midnight` theme matches a navy/gold terminal; try `theme list`.

## Run it locally

Double-click `index.html`, or serve the folder:

```bash
python3 -m http.server 8000   # then open http://localhost:8000
```

## Publish on GitHub Pages

1. Push these files to the `main` branch of a repository.
2. **Settings → Pages → Deploy from a branch → `main` / root**.
3. Your site goes live at `https://<your-user>.github.io/<repo-name>/`.

## Structure

```
index.html      one terminal window
css/style.css   themes (CSS variables) and terminal styling
js/app.js       questions (the T array), virtual filesystem, shell, lesson engine
.nojekyll       tells GitHub Pages to serve files as they are
```

## Edit the questions

Questions live in the `T` array in `js/app.js`:

```js
['t', 'A ___ is a high-speed area of memory…', 'register', 0, 'Explanation shown after answering']
['m', 'Question…', 'Correct option', ['Wrong 1', 'Wrong 2', 'Wrong 3'], 'Explanation']
```

- `t` = type the answer (`___` marks each blank, `a|b` accepts alternatives)
- `m` = multiple choice (the correct option is shuffled in with the wrong ones)

Progress is saved in your browser (`localStorage`). Fonts (JetBrains Mono) load from Google Fonts; offline it falls back to your system monospace font.
