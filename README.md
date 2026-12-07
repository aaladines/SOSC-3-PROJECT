# SOSC 3 Lesson Guide (Unit 6: Heteronormativity)

An interactive static web study guide for **SOSC 3 (Exploring Gender and Sexuality)** at UP Los Baños. It breaks down module readings on heteronormativity, patriarchy, sexism, misogyny, and VAWC into digestible summaries, Filipino examples, and self-checks.

## What It Does

* **Overview (`index.html`):** Connects core concepts to everyday Pinoy scenarios and maps how patriarchy, heteronormativity, sexism, misogyny, and gender-based violence link together.
* **Readings (`readings.html`):** Summarizes the four module readings with quick-jump links, key takeaways, and interactive hover/tap glossary tooltips.
* **Discussion (`discussion.html`):** Embeds the lesson video with reflection prompts whose notes auto-save to `localStorage`.
* **Practice (`practice.html`):** Includes a patriarchy self-audit checklist, a hostile vs. benevolent sexism sorter, a multiple-choice concept quiz, and essay tips.
* **References (`references.html`):** Lists cited academic readings and relevant Philippine laws.

## File Structure

```
sosc3-guide/
├── index.html            # Landing page, concept map, & author notes
├── readings.html         # Module readings with takeaways & glossary tooltips
├── discussion.html       # Video player & auto-saving reflection prompts
├── practice.html         # Audit, sexism sorter, quiz, & essay tips
├── references.html       # Cited works & Philippine laws
├── assets/               # Media files (discussion video)
├── css/                  # base.css, components.css, & pages.css
└── js/
    ├── main.js           # Entry point that mounts components per page
    ├── data/             # Content arrays & config (site, activities, readings, references)
    └── components/       # Vanilla JS DOM builders (navbar, footer, audit, sorter, quiz, notes, lists, readings)
```

## How the Code Works

* **No Frameworks:** Built purely with HTML, CSS, and vanilla JavaScript.
* **Data/UI Separation:** All quiz questions, glossary terms, and links live in `js/data/`, so updating content never requires editing HTML.
* **Component Mounting:** `main.js` checks which container IDs exist on the current page and runs the corresponding `mount*()` function from `js/components/`.
* **Client-Side Persistence:** Textareas with `data-note` automatically save and restore drafts using `localStorage`.     


## WEBSITE LINK
- https://aaladines.github.io/SOSC-3-PROJECT/