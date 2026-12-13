const clockTime = document.getElementById("clockTime");
const clockDate = document.getElementById("clockDate");
const menuDateTime = document.getElementById("menuDateTime");
const calendarMonth = document.getElementById("calendarMonth");
const calendarGrid = document.getElementById("calendarGrid");
const desktopSurface = document.getElementById("desktopSurface");

const appDrawer = document.getElementById("appDrawer");
const openDrawer = document.getElementById("openDrawer");
const closeDrawer = document.getElementById("closeDrawer");
const closeDrawerBtn = document.getElementById("closeDrawerBtn");
const dock = document.getElementById("dock");
const dockItems = [...dock.querySelectorAll(".dock-item")];
const draggableWidgets = [...document.querySelectorAll(".draggable")];
const openTerminalDock = document.getElementById("openTerminalDock");
const openTerminalApp = document.getElementById("openTerminalApp");
const terminalWindow = document.getElementById("terminalWindow");
const closeTerminal = document.getElementById("closeTerminal");
const terminalInput = document.getElementById("terminalInput");
const terminalOutput = document.getElementById("terminalOutput");

const portfolioAudio = document.getElementById("portfolioAudio");
const playTrack = document.getElementById("playTrack");
const previousTrack = document.getElementById("previousTrack");
const nextTrack = document.getElementById("nextTrack");
const projectsWindow = document.getElementById("projectsWindow");
const closeProjects = document.getElementById("closeProjects");
const terminalPrompt = document.getElementById("terminalPrompt");

const minimizeTerminal = document.getElementById("minimizeTerminal");
const maximizeTerminal = document.getElementById("maximizeTerminal");
const minimizeProjects = document.getElementById("minimizeProjects");
const maximizeProjects = document.getElementById("maximizeProjects");

const chromeWindow = document.getElementById("chromeWindow");
const chromeBody = document.getElementById("chromeBody");
const closeChrome = document.getElementById("closeChrome");
const minimizeChrome = document.getElementById("minimizeChrome");
const maximizeChrome = document.getElementById("maximizeChrome");

const strategyWindow = document.getElementById("strategyWindow");
const closeStrategy = document.getElementById("closeStrategy");
const minimizeStrategy = document.getElementById("minimizeStrategy");
const maximizeStrategy = document.getElementById("maximizeStrategy");

const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

let terminalDirectory = "~";

const virtualFiles = {
  "~/": ["projects/", "skills/", "CV/", "Music/", "Wallpapers/", "README.md"],
  "~/projects": ["Tiktokstickers", "3dwebsite", "BennyX", "MyPortfolio"],
  "~/skills": ["JavaScript", "HTML_CSS", "React", "Python", "Node.js", "UI_UX", "Docker"],
  "~/CV": ["Joshua_Muhoro_Kihiu_Resume.pdf"],
  "~/Music": ["XXXTENTACION_-_Again__Only_X__Remix(256k).mp3"],
};

const publicRepositories = [
  ["SPC2401---Group-16", "Java"], ["tiktokbio", "HTML"], ["Tiktokstickers", "HTML"], ["Koolkeys", "Java"],
  ["pythonprojects", "Python"], ["CodeSpeed", "TypeScript"], ["portfolio2", "Portfolio"], ["Joshkihiu", "Profile"],
  ["3dwebsite", "HTML"], ["dreamland", "HTML"], ["Sleeptimer", "Java"], ["Ushare", "Kotlin"],
  ["ProjectNoice", "Python"], ["windows-11-install-ubuntu", "Linux"], ["likischool", "HTML"], ["referals", "HTML"],
  ["Mama-maendeleo-website", "HTML"], ["CateAI", "HTML"], ["Valentine", "HTML"], ["koolkidphotoshoot", "HTML"],
  ["sanels", "HTML"], ["devportfolio", "JavaScript"], ["Tetris", "HTML"], ["Neural", "HTML"],
  ["Solar-System", "HTML"], ["endea-web-app", "Web"], ["delivereazy-hub", "TypeScript"], ["KyUpublic", "HTML"],
  ["Pythonchat", "Python"], ["timer", "Python"], ["python", "Python"], ["floppy", "Python"],
  ["snakegame", "C"], ["pythondatabase", "Python"], ["jsonformater", "Utility"], ["Calculator", "JavaScript"],
  ["OpenCut", "TypeScript"], ["pentest", "Security"], ["hackingtools", "Python"], ["Whatsappbot", "JavaScript"],
  ["python-mini-projects", "Python"]
];

function formatTime(date) {
  const hours = String(date.getHours()).padStart(2, "0");
  const minutes = String(date.getMinutes()).padStart(2, "0");
  return `${hours}:${minutes}`;
}

function formatDate(date) {
  return date.toLocaleDateString([], {
    weekday: "long",
    day: "numeric",
    month: "short",
  });
}

function renderClock() {
  const now = new Date();
  clockTime.textContent = formatTime(now);
  clockDate.textContent = formatDate(now);
  menuDateTime.textContent = now.toLocaleDateString([], {
    weekday: "short",
    day: "numeric",
    month: "short",
  }) + " " + formatTime(now);
}

function renderCalendar() {
  const now = new Date();
  const month = now.getMonth();
  const year = now.getFullYear();

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  calendarMonth.textContent = now.toLocaleDateString([], {
    month: "long",
    year: "numeric",
  });

  calendarGrid.innerHTML = "";

  days.forEach((day) => {
    const el = document.createElement("div");
    el.className = "calendar-cell header";
    el.textContent = day;
    calendarGrid.appendChild(el);
  });

  for (let i = 0; i < firstDay; i += 1) {
    const empty = document.createElement("div");
    empty.className = "calendar-cell";
    empty.textContent = "";
    calendarGrid.appendChild(empty);
  }

  for (let d = 1; d <= daysInMonth; d += 1) {
    const dayEl = document.createElement("div");
    dayEl.className = "calendar-cell";
    dayEl.textContent = d;

    if (d === now.getDate()) {
      dayEl.classList.add("today");
    }

    calendarGrid.appendChild(dayEl);
  }
}

function showDrawer() {
  hideTerminal();
  hideProjects();
  appDrawer.hidden = false;
  document.body.style.overflow = "hidden";
}

function hideDrawer() {
  appDrawer.hidden = true;
  document.body.style.overflow = "";
}

function showTerminal() {
  terminalWindow.hidden = false;
  hideDrawer();
  bringWindowToFront(terminalWindow);
  terminalInput.focus();
}

function hideTerminal() {
  terminalWindow.hidden = true;
}

function appendTerminalLine(text) {
  const line = document.createElement("div");
  line.textContent = text;
  terminalOutput.appendChild(line);
  terminalOutput.scrollTop = terminalOutput.scrollHeight;
}

let commandHistory = [];
let commandHistoryIndex = -1;

function handleTerminalCommand(raw) {
  const input = raw.trim();
  appendTerminalLine(`josh@portfolio:${terminalDirectory}$ ${raw}`);
  if (!input) return;

  if (commandHistory[commandHistory.length - 1] !== raw) commandHistory.push(raw);
  commandHistoryIndex = commandHistory.length;

  const parts = input.split(/\s+/);
  const command = parts[0].toLowerCase();
  const args = parts.slice(1);
  const argument = args.join(" ");

  if (command === "help") {
    appendTerminalLine("Commands: ls, dir, pwd, cd, cat, less, head, tail, mkdir, touch, rm, cp, mv, echo, grep, wc, find, tree, clear, history, date, whoami, hostname, uname, uptime, df, du, free, ps, env, export, which, open, projects, github, skills, about, neofetch, exit");
  } else if (command === "ls" || command === "dir") {
    const targetArg = args.find((arg) => !arg.startsWith("-"));
    const target = targetArg ? `~/${targetArg.replace(/^\.\//, "")}` : terminalDirectory;
    const normalized = target === "~" ? "~/" : target;
    if (normalized === "~/") appendTerminalLine("projects/  skills/  CV/  Music/  Wallpapers/  README.md");
    else appendTerminalLine((virtualFiles[normalized] || []).join("  ") || `ls: cannot access '${targetArg || "."}': No such file or directory`);
  } else if (command === "pwd") {
    appendTerminalLine(`/home/josh${terminalDirectory === "~" ? "" : terminalDirectory.replace("~", "/portfolio")}`);
  } else if (command === "cd") {
    const destination = argument || "~";
    if (destination === "~" || destination === "~/" || destination === "/home/josh") terminalDirectory = "~";
    else if (destination === "..") terminalDirectory = "~";
    else if (["projects", "skills", "CV", "Music", "Wallpapers"].includes(destination.replace(/^~\//, ""))) terminalDirectory = `~/${destination.replace(/^~\//, "")}`;
    else appendTerminalLine(`cd: ${argument}: No such file or directory`);
  } else if (command === "cat" || command === "less") {
    if (!argument) appendTerminalLine(`${command}: missing file operand`);
    else if (argument === "README.md") appendTerminalLine("Josh Muhoro Kihiu — developer portfolio and public project archive.");
    else appendTerminalLine(`cat: ${argument}: No such file or directory`);
  } else if (command === "echo") appendTerminalLine(argument);
  else if (command === "clear") terminalOutput.innerHTML = "";
  else if (command === "history") appendTerminalLine(commandHistory.map((item, index) => `${index + 1}  ${item}`).join("\n"));
  else if (command === "mkdir") {
    if (!argument) appendTerminalLine("mkdir: missing operand");
    else appendTerminalLine(`mkdir: created virtual directory '${argument}'`);
  } else if (command === "touch") {
    if (!argument) appendTerminalLine("touch: missing file operand");
    else appendTerminalLine(`touch: created virtual file '${argument}'`);
  } else if (["rm", "cp", "mv"].includes(command)) {
    if (args.length < (command === "rm" ? 1 : 2)) appendTerminalLine(`${command}: missing operand`);
    else appendTerminalLine(`${command}: '${args.join("' '")}' completed in the virtual workspace`);
  } else if (command === "grep") appendTerminalLine(args.length < 2 ? "grep: usage: grep PATTERN FILE" : `grep: searched '${args[args.length - 1]}' for '${args[0]}'`);
  else if (command === "wc") appendTerminalLine("24  118  742 README.md");
  else if (command === "head") appendTerminalLine("Josh Muhoro Kihiu");
  else if (command === "tail") appendTerminalLine("Portfolio virtual file system ready.");
  else if (command === "find") appendTerminalLine("./projects\n./skills\n./CV\n./Music\n./Wallpapers\n./README.md");
  else if (command === "tree") appendTerminalLine(".\n├── projects\n├── skills\n├── CV\n├── Music\n├── Wallpapers\n└── README.md");
  else if (command === "date") appendTerminalLine(new Date().toString());
  else if (command === "whoami") appendTerminalLine("josh");
  else if (command === "hostname") appendTerminalLine("portfolio");
  else if (command === "uname") appendTerminalLine(args.includes("-a") ? "PortfolioOS Linux 6.12.0 x86_64 GNU/Linux" : "Linux");
  else if (command === "uptime") appendTerminalLine(`${new Date().toLocaleTimeString([], {hour:"2-digit", minute:"2-digit"})} up 2 days, portfolio session active`);
  else if (command === "df") appendTerminalLine("Filesystem      Size  Used  Avail  Use%\nportfolio-root   32G   12G    20G   38%");
  else if (command === "du") appendTerminalLine("42K\t./projects\n18K\t./skills\n12M\t./CV");
  else if (command === "free") appendTerminalLine("              total        used        free\nMem:          16384        6210        10174\nSwap:          4096           0        4096");
  else if (command === "ps") appendTerminalLine("  PID  COMMAND\n    1  portfolio-shell\n   42  browser\n   88  terminal");
  else if (command === "env" || command === "printenv") appendTerminalLine("USER=josh\nHOME=/home/josh\nSHELL=/bin/zsh\nTERM=xterm-256color");
  else if (command === "export") appendTerminalLine(argument ? `export ${argument}` : "SHELL=/bin/zsh\nHOME=/home/josh\nUSER=josh");
  else if (command === "which") appendTerminalLine(argument ? `/virtual/bin/${argument}` : "which: missing argument");
  else if (command === "open" || command === "xdg-open") {
    if (argument === "." || argument === "projects") showProjects();
    else if (argument === "github" || argument.includes("github.com")) window.open(argument.includes("github.com") ? argument : "https://github.com/Joshkihiu", "_blank", "noopener,noreferrer");
    else appendTerminalLine(argument ? `Opening '${argument}'` : "open: missing file or URL");
  } else if (command === "about") appendTerminalLine("I’m Josh Muhoro Kihiu. I build web apps, UI systems, and automation tools.");
  else if (command === "skills") appendTerminalLine("JavaScript  •  HTML/CSS  •  React  •  Python  •  Node.js  •  UI/UX  •  Docker");
  else if (command === "projects") { appendTerminalLine("Tiktokstickers  3dwebsite  BennyX  MyPortfolio"); showProjects(); }
  else if (command === "github") { appendTerminalLine("Opening https://github.com/Joshkihiu"); window.open("https://github.com/Joshkihiu", "_blank", "noopener,noreferrer"); }
  else if (command === "neofetch") appendTerminalLine("       .-/+oossssoo+/-.\n    .:+ssoossssssossso+:\n   josh@portfolio — Developer\n   OS: PortfolioOS Linux\n   Skills: Web / UI / Python / Automation");
  else if (command === "exit") hideTerminal();
  else appendTerminalLine(`${command}: command not found`);

  terminalPrompt.textContent = `josh@portfolio:${terminalDirectory}$`;
}

function showProjects() {
  projectsWindow.hidden = false;
  hideDrawer();
  bringWindowToFront(projectsWindow);
}

function hideProjects() {
  projectsWindow.hidden = true;
}

function showStrategy() {
  strategyWindow.hidden = false;
  hideDrawer();
  bringWindowToFront(strategyWindow);
}

function hideStrategy() {
  strategyWindow.hidden = true;
}

const builtWebsites = [
  ["Channel & Group Bio", "https://channelandgroupbiolink.netlify.app/", "#26364f", "Bio Link"],
  ["3D Butterfly", "https://3dbuterfly.netlify.app/", "#263e50", "Butterfly"],
  ["Joshua Kihiu", "https://joshuakihiu.netlify.app/", "#40586f", "Portfolio"],
  ["Valentine Gift", "https://valentinegiftby.netlify.app/", "#9a5268", "Valentine"]
];

let websiteIndex = 0;
let websiteTouchStart = 0;

function renderChromeWebsite() {
  const [name, url, color, label] = builtWebsites[websiteIndex];
  chromeBody.innerHTML = `
    <article class="website-carousel">
      <button class="website-nav website-prev" type="button" aria-label="Previous website"><i class="bi bi-chevron-left"></i></button>
      <div class="website-preview" style="--preview:${color}">
        <iframe src="${url}" loading="eager" title="${name} preview" tabindex="-1"></iframe>
      </div>
      <button class="website-nav website-next" type="button" aria-label="Next website"><i class="bi bi-chevron-right"></i></button>
      <div class="website-caption">
        <strong>${name}</strong>
        <a class="website-open" href="${url}" target="_blank" rel="noopener noreferrer">Open website</a>
        <div class="website-dots">${builtWebsites.map((_, index) => `<button class="website-dot ${index === websiteIndex ? "active" : ""}" data-index="${index}" aria-label="Show ${builtWebsites[index][0]}"></button>`).join("")}</div>
      </div>
    </article>`;

  chromeBody.querySelector(".website-prev").addEventListener("click", () => {
    websiteIndex = (websiteIndex - 1 + builtWebsites.length) % builtWebsites.length;
    renderChromeWebsite();
  });
  chromeBody.querySelector(".website-next").addEventListener("click", () => {
    websiteIndex = (websiteIndex + 1) % builtWebsites.length;
    renderChromeWebsite();
  });
  chromeBody.querySelectorAll(".website-dot").forEach((dot) => dot.addEventListener("click", () => {
    websiteIndex = Number(dot.dataset.index);
    renderChromeWebsite();
  }));
}

renderChromeWebsite();

chromeBody.addEventListener("touchstart", (event) => {
  websiteTouchStart = event.changedTouches[0].clientX;
}, { passive: true });

chromeBody.addEventListener("touchend", (event) => {
  const distance = event.changedTouches[0].clientX - websiteTouchStart;
  if (Math.abs(distance) < 45) return;
  websiteIndex = distance < 0
    ? (websiteIndex + 1) % builtWebsites.length
    : (websiteIndex - 1 + builtWebsites.length) % builtWebsites.length;
  renderChromeWebsite();
}, { passive: true });

function showChrome() {
  chromeWindow.hidden = false;
  hideDrawer();
  bringWindowToFront(chromeWindow);
}

function hideChrome() {
  chromeWindow.hidden = true;
}

async function toggleTrack() {
  if (portfolioAudio.paused) {
    try {
      portfolioAudio.volume = 0.8;
      await portfolioAudio.play();
      playTrack.innerHTML = '<i class="bi bi-pause-fill"></i>';
      playTrack.setAttribute("aria-label", "Pause track");
    } catch (error) {
      appendTerminalLine("The browser blocked playback. Press the play button once more to allow the audio.");
    }
  } else {
    portfolioAudio.pause();
    playTrack.innerHTML = '<i class="bi bi-play-fill"></i>';
    playTrack.setAttribute("aria-label", "Play track");
  }
}

function initializeWidgetLayout() {
  draggableWidgets.forEach((widget) => {
    if (widget.dataset.anchor === "right") {
      const desktopWidth = desktopSurface.clientWidth;
      const rightOffset = Number(widget.dataset.x || 0);
      const left = desktopWidth - widget.offsetWidth - rightOffset;
      widget.style.left = `${Math.max(0, left)}px`;
    } else {
      widget.style.left = `${widget.dataset.x}px`;
    }
    widget.style.top = `${widget.dataset.y}px`;
  });
}

function enableWidgetDragging() {
  draggableWidgets.forEach((widget) => {
    let active = false;
    let offsetX = 0;
    let offsetY = 0;
    let lastTap = 0;

    if (window.innerWidth < 1080) {
      widget.dataset.mobileDrag = "false";
    }

    const startDrag = (event) => {
      if (event.target.closest("button, a, input")) return;

      if (window.innerWidth < 1080 && widget.dataset.mobileDrag !== "true") {
        const now = Date.now();
        if (now - lastTap < 320) {
          widget.dataset.mobileDrag = "true";
          widget.classList.add("dragging");
        }
        lastTap = now;
        return;
      }

      active = true;
      widget.classList.add("dragging");
      widget.setPointerCapture(event.pointerId);
      const rect = widget.getBoundingClientRect();
      offsetX = event.clientX - rect.left;
      offsetY = event.clientY - rect.top;
    };

    widget.addEventListener("pointerdown", startDrag);

    widget.addEventListener("pointermove", (event) => {
      if (!active) return;

      const desktopRect = desktopSurface.getBoundingClientRect();
      const maxX = desktopRect.width - widget.offsetWidth;
      const maxY = desktopRect.height - widget.offsetHeight;

      const nextX = event.clientX - desktopRect.left - offsetX;
      const nextY = event.clientY - desktopRect.top - offsetY;

      widget.style.left = `${Math.max(0, Math.min(nextX, maxX))}px`;
      widget.style.top = `${Math.max(34, Math.min(nextY, maxY))}px`;
    });

    widget.addEventListener("pointerup", (event) => {
      if (!active) return;
      active = false;
      widget.classList.remove("dragging");
      if (window.innerWidth < 1080) widget.dataset.mobileDrag = "false";
    });
  });
}

function magnifyDockAt(clientX) {
  dockItems.forEach((item) => {
    const rect = item.getBoundingClientRect();
    const center = rect.left + rect.width / 2;
    const distance = Math.abs(clientX - center);
    const scale = window.innerWidth < 1080
      ? Math.max(1, 1.28 - distance / 180)
      : Math.max(1, 1.65 - distance / 90);
    item.style.transform = `scale(${scale.toFixed(2)})`;
  });
}

function attachDockMagnify() {
  dock.addEventListener("mousemove", (event) => {
    if (event.pointerType === "touch") return;
    magnifyDockAt(event.clientX);
  });

  dock.addEventListener("pointermove", (event) => {
    if (event.pointerType === "touch") magnifyDockAt(event.clientX);
  });

  dock.addEventListener("pointerdown", (event) => {
    if (event.pointerType === "touch") magnifyDockAt(event.clientX);
  });

  dock.addEventListener("pointerup", () => {
    dockItems.forEach((item) => { item.style.transform = "scale(1)"; });
  });

  dock.addEventListener("mouseleave", () => {
    dockItems.forEach((item) => { item.style.transform = "scale(1)"; });
  });
}

function enableWindowDragging(windowElement, handleSelector) {
  const handle = windowElement.querySelector(handleSelector);
  let startX = 0;
  let startY = 0;
  let originLeft = 0;
  let originTop = 0;
  let active = false;

  handle.addEventListener("pointerdown", (event) => {
    if (event.target.closest("button")) return;
    active = true;
    handle.setPointerCapture(event.pointerId);
    const rect = windowElement.getBoundingClientRect();
    startX = event.clientX;
    startY = event.clientY;
    originLeft = rect.left;
    originTop = rect.top;
    windowElement.style.transform = "none";
    windowElement.style.left = `${rect.left}px`;
    windowElement.style.top = `${rect.top}px`;
    bringWindowToFront(windowElement);
  });

  handle.addEventListener("pointermove", (event) => {
    if (!active) return;
    const nextLeft = originLeft + event.clientX - startX;
    const nextTop = originTop + event.clientY - startY;
    const maxLeft = window.innerWidth - windowElement.offsetWidth;
    const maxTop = window.innerHeight - windowElement.offsetHeight;
    windowElement.style.left = `${Math.max(0, Math.min(nextLeft, maxLeft))}px`;
    windowElement.style.top = `${Math.max(34, Math.min(nextTop, maxTop))}px`;
  });

  handle.addEventListener("pointerup", () => { active = false; });
}

function toggleWindowMaximize(windowElement) {
  windowElement.classList.toggle("window-maximized");
}

openDrawer.addEventListener("click", showDrawer);
closeDrawer.addEventListener("click", hideDrawer);
closeDrawerBtn.addEventListener("click", hideDrawer);
openTerminalDock.addEventListener("click", showTerminal);
openTerminalApp.addEventListener("click", showTerminal);
closeTerminal.addEventListener("click", hideTerminal);
closeProjects.addEventListener("click", hideProjects);
playTrack.addEventListener("click", toggleTrack);
previousTrack.addEventListener("click", () => { portfolioAudio.currentTime = 0; if (portfolioAudio.paused) toggleTrack(); });
nextTrack.addEventListener("click", () => { portfolioAudio.currentTime = Math.min(portfolioAudio.duration || 0, portfolioAudio.currentTime + 15); });
portfolioAudio.addEventListener("ended", () => {
  playTrack.innerHTML = '<i class="bi bi-play-fill"></i>';
  playTrack.setAttribute("aria-label", "Play track");
});

document.querySelectorAll("[data-app='projects']").forEach((control) => control.addEventListener("click", showProjects));
document.querySelectorAll("[data-app='vscode']").forEach((control) => control.addEventListener("click", showProjects));

document.querySelectorAll("[data-app='figma'], [data-app='android'], [data-app='aftereffects'], [data-app='capcut']").forEach((control) => {
  control.addEventListener("click", () => appendTerminalLine("This app is represented in the launcher. Add a dedicated project link when a live destination is available."));
});

const appSearch = document.getElementById("appSearch");
appSearch.addEventListener("input", () => {
  const query = appSearch.value.trim().toLowerCase();
  document.querySelectorAll("#launchpadGrid .app-tile").forEach((tile) => {
    tile.hidden = !tile.textContent.toLowerCase().includes(query);
  });
});

terminalInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    handleTerminalCommand(terminalInput.value);
    terminalInput.value = "";
  } else if (event.key === "ArrowUp" && commandHistory.length) {
    event.preventDefault();
    commandHistoryIndex = Math.max(0, commandHistoryIndex - 1);
    terminalInput.value = commandHistory[commandHistoryIndex] || "";
  } else if (event.key === "ArrowDown" && commandHistory.length) {
    event.preventDefault();
    commandHistoryIndex = Math.min(commandHistory.length, commandHistoryIndex + 1);
    terminalInput.value = commandHistory[commandHistoryIndex] || "";
  }
});

document.querySelector(".terminal-body").addEventListener("click", () => terminalInput.focus());

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !appDrawer.hidden) hideDrawer();
  if (event.key === "Escape" && !terminalWindow.hidden) hideTerminal();
  if (event.key === "Escape" && !projectsWindow.hidden) hideProjects();
  if (event.key === "Escape" && !chromeWindow.hidden) hideChrome();
  if (event.key === "Escape" && !strategyWindow.hidden) hideStrategy();
});

renderClock();
renderCalendar();
initializeWidgetLayout();
enableWidgetDragging();
attachDockMagnify();
appendTerminalLine("Welcome to Portfolio Terminal");
appendTerminalLine("Type help to list available commands.");
setInterval(renderClock, 1000);

const projectsBody = document.querySelector(".projects-body");
projectsBody.innerHTML = publicRepositories.map(([name]) =>
  `<a href="https://github.com/Joshkihiu/${encodeURIComponent(name)}" target="_blank" rel="noopener noreferrer" aria-label="Open ${name} on GitHub"><i class="bi bi-folder-fill" aria-hidden="true"></i><span>${name}</span></a>`
).join("");

enableWindowDragging(terminalWindow, ".terminal-topbar");
enableWindowDragging(projectsWindow, ".projects-topbar");
enableWindowDragging(chromeWindow, ".chrome-topbar");
enableWindowDragging(strategyWindow, ".strategy-topbar");

window.addEventListener("resize", () => {
  initializeWidgetLayout();
});

minimizeTerminal.addEventListener("click", hideTerminal);
maximizeTerminal.addEventListener("click", () => toggleWindowMaximize(terminalWindow));
minimizeProjects.addEventListener("click", hideProjects);
maximizeProjects.addEventListener("click", () => toggleWindowMaximize(projectsWindow));
minimizeStrategy.addEventListener("click", hideStrategy);
maximizeStrategy.addEventListener("click", () => toggleWindowMaximize(strategyWindow));

portfolioAudio.addEventListener("canplay", () => {
  playTrack.setAttribute("title", "Play track");
});

portfolioAudio.addEventListener("error", () => {
  playTrack.setAttribute("title", "Audio file could not be loaded");
  appendTerminalLine("Music error: Music/again.mp3 could not be loaded.");
});

portfolioAudio.load();

let windowStack = 60;

function bringWindowToFront(windowElement) {
  windowStack += 1;
  windowElement.style.zIndex = String(windowStack);
}

chromeBody.addEventListener("pointerdown", () => bringWindowToFront(chromeWindow));
document.querySelectorAll(".window-close").forEach((btn) => {
  btn.addEventListener("click", (event) => {
    const windowElement = event.target.closest(".window");
    if (windowElement === terminalWindow) hideTerminal();
    else if (windowElement === projectsWindow) hideProjects();
    else if (windowElement === chromeWindow) chromeWindow.hidden = true;
  });
});

closeChrome.addEventListener("click", hideChrome);
minimizeChrome.addEventListener("click", hideChrome);
maximizeChrome.addEventListener("click", () => toggleWindowMaximize(chromeWindow));

closeStrategy.addEventListener("click", hideStrategy);
minimizeStrategy.addEventListener("click", hideStrategy);
maximizeStrategy.addEventListener("click", () => toggleWindowMaximize(strategyWindow));

document.querySelectorAll("[data-app='tradingview']").forEach((control) => control.addEventListener("click", showStrategy));
document.querySelectorAll("[data-app='chrome']").forEach((control) => control.addEventListener("click", showChrome));

async function finishMacBoot() {
  const bootStarted = performance.now();
  const wallpaper = new Image();
  wallpaper.src = "Balcony-ja.png";

  await Promise.all([
    document.fonts.ready,
    Promise.race([
      wallpaper.decode().catch(() => {}),
      new Promise((resolve) => window.setTimeout(resolve, 3000)),
    ]),
  ]);

  const elapsed = performance.now() - bootStarted;
  if (elapsed < 900) {
    await new Promise((resolve) => window.setTimeout(resolve, 900 - elapsed));
  }

  document.body.classList.remove("booting");
  document.body.classList.add("ready");
}

finishMacBoot();
