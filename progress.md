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
- Terminal output uses two desktop columns with alternating cyan/green output colors

## Recent Fixes
- Opening Launchpad closes Terminal and Projects so windows cannot overlap
- Terminal input is explicitly colored and configured to retain its caret
- Terminal drag positions use the title bar's viewport offset instead of center-transform math
- Mobile removes the calendar and adds snap/overscroll launcher scrolling
- The audio element uses `preload=auto`, `playsinline`, and a simplified local filename
- Launchpad now avoids expensive blur and heavy animation so app selection opens faster
- Chrome uses the official Chrome logo in dock and Launchpad
- Chrome browser window displays live lazy-loaded previews for Channel & Group Bio, 3D Butterfly, Joshua Kihiu, and Valentine Gift
- Chrome title-bar controls are isolated above preview iframes
- TradingView now uses the official brand icon in dock and Launchpad
- Chrome listener is active for dock and Launchpad and opens one website preview at a time
- Chrome supports arrows and dots; swipe navigation remains enabled
- Strategy screenshot uses full contain fit inside the TradingView window
- Added After Effects and CapCut TikTok links to koolkid_mcool
- Added Email and WhatsApp Launchpad apps
- Launchpad touch states no longer show a dull blue mobile selection tint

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

## TradingView Integration
- Added TradingView app with native traffic-light controls
- TradingView opens `tradescreenshot.png` inside a draggable strategy window
- Chrome now displays one live website at a time in a compact macOS browser window
- Website previews support swipe navigation, arrows, and dot navigation to reduce memory use
- Chrome is a compact 620×430 macOS browser window
- It shows one live website preview at a time with arrows, dots, and swipe navigation
- Removed the large website grid and internal scrollbar-heavy presentation

## Asset Preload and Loading Veil
- Added macOS-style loading screen to cover first-paint font and wallpaper shifts
- Preloads Balcony-ja.png and the PunkKid/Rafika local fonts
- Desktop reveals only after fonts and wallpaper finish loading, with a short minimum boot display

## Android/Mobile Layout
- Mobile layout keeps Welcome above the clock and Now Playing widgets
- Calendar remains hidden on mobile while Time and Now Playing remain visible
- Mobile dock remains visible at the bottom and scrolls horizontally for all apps
- Verified at a 390×844 mobile viewport with no widget overlap
- Mobile clock sits above Welcome without a card; desktop clock layout remains unchanged
- Mobile widgets support double-tap to activate, then touch-drag to reposition
- Mobile dock remains visible and scrollable for every app
- Mobile Launchpad expands as a full app selector in a 3-column scrollable grid
- Mobile dock is fixed at the safe bottom edge and remains horizontally scrollable without being clipped
- Desktop dock uses absolute bottom positioning and overflow remains visible for hover magnification
- Mobile clock is centered above Welcome without a card; desktop clock remains unchanged

## Dock Cleanup
- Removed individual dock-item card backgrounds and borders; icons now sit directly on the macOS dock bar
- Mobile dock apps now magnify beneath touch/swipe input like macOS
- Top bar uses compact `Download CV →` text on mobile
- Dock and Launchpad order swaps LinkedIn/Figma and Chrome/Android Studio
