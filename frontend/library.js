const stories = [
  {
    id: "story-1",
    title: "Mùa hạ cuối cùng",
    author: "An Nhiên",
    initial: "H",
    color: "rose"
  },
  {
    id: "story-2",
    title: "Người giữ những vì sao",
    author: "Minh Khuê",
    initial: "V",
    color: "blue"
  },
  {
    id: "story-3",
    title: "Thành phố không ngủ",
    author: "Lâm",
    initial: "T",
    color: "green"
  }
];

const favoriteKey = "zerochapter-demo-favorites";
const historyKey = "zerochapter-demo-history";

function readList(key, defaultValue) {
  try {
    const savedValue = localStorage.getItem(key);

    if (savedValue === null) {
      localStorage.setItem(key, JSON.stringify(defaultValue));
      return defaultValue;
    }

    const parsedValue = JSON.parse(savedValue);
    return Array.isArray(parsedValue) ? parsedValue : defaultValue;
  } catch {
    return defaultValue;
  }
}

let favoriteIds = readList(favoriteKey, ["story-1", "story-2"]);
let readingHistory = readList(historyKey, [
  {
    storyId: "story-1",
    chapterId: "chapter-8",
    chapterTitle: "Chương 8: Cơn mưa đầu mùa",
    progress: 68
  },
  {
    storyId: "story-3",
    chapterId: "chapter-3",
    chapterTitle: "Chương 3: Ánh đèn cuối phố",
    progress: 32
  }
]);

const favoritesList = document.querySelector("#favorites-list");
const historyList = document.querySelector("#history-list");
const favoritesEmpty = document.querySelector("#favorites-empty");
const historyEmpty = document.querySelector("#history-empty");
const favoritesCount = document.querySelector("#favorites-count");
const historyCount = document.querySelector("#history-count");
const favoritesSection = document.querySelector("#favorites-section");
const historySection = document.querySelector("#history-section");
const readerDialog = document.querySelector("#reader-dialog");

function createElement(tag, className, text) {
  const element = document.createElement(tag);

  if (className) {
    element.className = className;
  }

  if (text) {
    element.textContent = text;
  }

  return element;
}

function createStoryCover(story) {
  const cover = createElement("div", `story-cover cover-${story.color}`);
  cover.setAttribute("aria-hidden", "true");
  cover.textContent = story.initial;
  return cover;
}

function createFavoriteCard(story) {
  const card = createElement("article", "story-card");
  const details = createElement("div", "story-card-details");
  const title = createElement("h3", "", story.title);
  const author = createElement("p", "story-author", `Tác giả ${story.author}`);
  const removeButton = createElement("button", "secondary-button", "Bỏ yêu thích");

  removeButton.type = "button";
  removeButton.dataset.removeFavorite = story.id;

  details.append(title, author, removeButton);
  card.append(createStoryCover(story), details);

  return card;
}

function createHistoryCard(historyItem) {
  const story = stories.find((item) => item.id === historyItem.storyId);

  if (!story) {
    return null;
  }

  const card = createElement("article", "story-card");
  const details = createElement("div", "story-card-details");
  const title = createElement("h3", "", story.title);
  const author = createElement("p", "story-author", `Tác giả ${story.author}`);
  const chapter = createElement("p", "chapter-label", historyItem.chapterTitle);
  const progress = document.createElement("progress");
  const resumeButton = createElement("button", "primary-button", "Đọc tiếp");

  progress.className = "reading-progress";
  progress.max = 100;
  progress.value = historyItem.progress;
  progress.setAttribute("aria-label", `Đã đọc ${historyItem.progress}%`);

  resumeButton.type = "button";
  resumeButton.dataset.resumeStory = story.id;
  resumeButton.dataset.chapterId = historyItem.chapterId;
  resumeButton.dataset.chapterTitle = historyItem.chapterTitle;

  details.append(title, author, chapter, progress, resumeButton);
  card.append(createStoryCover(story), details);

  return card;
}

function renderFavorites() {
  favoritesList.replaceChildren();

  const favoriteStories = stories.filter((story) => favoriteIds.includes(story.id));

  favoriteStories.forEach((story) => {
    favoritesList.append(createFavoriteCard(story));
  });

  favoritesCount.textContent = `${favoriteStories.length} truyện`;
  favoritesEmpty.hidden = favoriteStories.length > 0;
}

function renderHistory() {
  historyList.replaceChildren();

  const cards = readingHistory
    .map(createHistoryCard)
    .filter((card) => card !== null);

  cards.forEach((card) => {
    historyList.append(card);
  });

  historyCount.textContent = `${cards.length} truyện`;
  historyEmpty.hidden = cards.length > 0;
}

document.querySelectorAll(".library-tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    const showFavorites = tab.dataset.section === "favorites";

    favoritesSection.hidden = !showFavorites;
    historySection.hidden = showFavorites;

    document.querySelectorAll(".library-tab").forEach((item) => {
      const isActive = item === tab;
      item.classList.toggle("is-active", isActive);
      item.setAttribute("aria-selected", String(isActive));
    });
  });
});

favoritesList.addEventListener("click", (event) => {
  const button = event.target.closest("[data-remove-favorite]");

  if (!button) {
    return;
  }

  favoriteIds = favoriteIds.filter((id) => id !== button.dataset.removeFavorite);
  localStorage.setItem(favoriteKey, JSON.stringify(favoriteIds));
  renderFavorites();
});

historyList.addEventListener("click", (event) => {
  const button = event.target.closest("[data-resume-story]");

  if (!button) {
    return;
  }

  const story = stories.find((item) => item.id === button.dataset.resumeStory);

  document.querySelector("#reader-story-title").textContent = story.title;
  document.querySelector("#reader-chapter-title").textContent =
    `${button.dataset.chapterId} · ${button.dataset.chapterTitle}`;

  readerDialog.showModal();
});

document.querySelector("#close-reader").addEventListener("click", () => {
  readerDialog.close();
});

readerDialog.addEventListener("click", (event) => {
  if (event.target === readerDialog) {
    readerDialog.close();
  }
});

renderFavorites();
renderHistory();