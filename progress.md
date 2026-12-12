# PortfolioOS Progress

## Current State
- macOS-style portfolio desktop with Balcony-ja.png wallpaper
- Live clock and date use zero-padded `HH:MM` formatting
- Calendar widget is hidden on mobile widths
- Launchpad and dock are touch-scrollable on mobile
- Projects/VS Code window contains the public GitHub repository list
- Terminal and Projects windows support independent dragging and native traffic-light controls
- Local MP3 player uses `Music/again.mp3`
- CV download link points to `CV/Joshua_Muhoro_Kihiu_Resume.pdf`

## Terminal
- The terminal input remains visible inline at the bottom of the Terminal window
- Clicking terminal output focuses the input
- Command history works with ArrowUp and ArrowDown
- Supported virtual commands include:
  `ls`, `dir`, `pwd`, `cd`, `cat`, `less`, `head`, `tail`, `mkdir`, `touch`, `rm`, `cp`, `mv`, `echo`, `grep`, `wc`, `find`, `tree`, `clear`, `history`, `date`, `whoami`, `hostname`, `uname`, `uptime`, `df`, `du`, `free`, `ps`, `env`, `export`, `which`, `open`, `xdg-open`, `projects`, `github`, `skills`, `about`, `neofetch`, and `exit`
- These are browser-side virtual shell commands, not host OS process execution
- Future work: a real filesystem backend and WebAssembly/native shell bridge would allow unrestricted real command execution
- Terminal input now has a fully transparent native appearance with green monospace text and a green caret
- Typed terminal text remains visible before Enter and command history works with ArrowUp/ArrowDown

## Recent Fixes
- Opening Launchpad closes Terminal and Projects so windows cannot overlap
- Terminal input is explicitly colored and configured to retain its caret
- Terminal drag positions use the title bar's viewport offset instead of center-transform math
- Mobile removes the calendar and adds snap/overscroll launcher scrolling
- The audio element uses `preload=auto`, `playsinline`, and a simplified local filename

## Remaining Visual Work
- Verify Terminal and Projects at the user's actual viewport sizes
- Verify music playback on Android Chrome/Safari restrictions
- Replace remaining Bootstrap/placeholder app icons with exact local app assets if supplied

## Running Preview
- Start: `python3 -m http.server 4173`
- URL: `http://127.0.0.1:4173/`

## LinkedIn and Chrome Integration
- LinkedIn app forwards to `https://www.linkedin.com/in/joshuakihiu`
- Chrome app opens a macOS-style website browser with named previews and forward links
- Website names are shown without raw URLs, keeping the interface clean
- Opening or dragging a window now raises it above Terminal and Projects using window stacking
