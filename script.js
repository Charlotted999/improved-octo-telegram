const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector(".site-nav");

menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  siteNav.classList.toggle("is-open", !isExpanded);
});

siteNav.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    menuToggle.setAttribute("aria-expanded", "false");
    siteNav.classList.remove("is-open");
  }
});

const buildTabs = [...document.querySelectorAll(".build-tab")];
const buildPanels = [...document.querySelectorAll(".build-panel")];

function selectBuildStage(selectedTab, moveFocus = false) {
  buildTabs.forEach((tab) => {
    const isSelected = tab === selectedTab;
    tab.setAttribute("aria-selected", String(isSelected));
    tab.tabIndex = isSelected ? 0 : -1;
  });

  buildPanels.forEach((panel) => {
    panel.hidden = panel.id !== selectedTab.getAttribute("aria-controls");
  });

  if (moveFocus) selectedTab.focus();
}

buildTabs.forEach((tab, index) => {
  tab.addEventListener("click", () => selectBuildStage(tab));
  tab.addEventListener("keydown", (event) => {
    let nextIndex;

    if (event.key === "ArrowRight") nextIndex = (index + 1) % buildTabs.length;
    if (event.key === "ArrowLeft") nextIndex = (index - 1 + buildTabs.length) % buildTabs.length;
    if (event.key === "Home") nextIndex = 0;
    if (event.key === "End") nextIndex = buildTabs.length - 1;

    if (nextIndex !== undefined) {
      event.preventDefault();
      selectBuildStage(buildTabs[nextIndex], true);
    }
  });
});
