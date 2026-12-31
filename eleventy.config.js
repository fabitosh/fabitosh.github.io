import {feedPlugin} from "@11ty/eleventy-plugin-rss";
import fg from "fast-glob";
import Shiki from '@shikijs/markdown-it'
import markdownIt from "markdown-it";
import {alertPlugin} from "markdown-it-github-alert";
import texmath from 'markdown-it-texmath';
import katex from 'katex';

const photographyImages = fg.sync(['assets/photography/**/*.jpg', '!**/_site']).sort((a, b) =>
    a.localeCompare(b, undefined, { numeric: true })
);

export default async function (eleventyConfig) {
    // Repo-internal markdown that must not become public pages
    eleventyConfig.ignores.add("README.md");
    eleventyConfig.ignores.add("AGENTS.md");
    eleventyConfig.ignores.add("obsidian_sync/**");
    eleventyConfig.ignores.add(".prompts/**");

    eleventyConfig.addCollection('notes', function (collectionApi) {
        const notes = collectionApi.getFilteredByGlob('notes/*.md');
        // oldest changes first, like Eleventy's default order: the notes page reverses it to show the latest
        notes.sort((a, b) => {
            const dateA = a.data.mtime || a.data.btime;
            const dateB = b.data.mtime || b.data.btime;
            return new Date(dateA) - new Date(dateB);
        });
        return notes;
    });

    // Unique tags across notes with counts, sorted by frequency then alphabetically
    eleventyConfig.addCollection('noteTags', function (collectionApi) {
        const notes = collectionApi.getFilteredByGlob('notes/*.md');
        const counts = new Map();
        for (const note of notes) {
            for (const tag of note.data.tags || []) {
                counts.set(tag, (counts.get(tag) || 0) + 1);
            }
        }
        return Array.from(counts.entries())
            .map(([name, count]) => ({ name, count }))
            .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
    });

    // The feed announces a note once, when it's published; updates don't bring it back
    eleventyConfig.addCollection('feed', function (collectionApi) {
        const notes = collectionApi.getFilteredByGlob('notes/*.md');
        // The feed dates items by item.date, which defaults to the file creation time (in CI the checkout time).
        // Computed data can't override it, so set it here from the publish date.
        for (const note of notes) {
            if (note.data.btime) note.date = new Date(note.data.btime);
        }
        // oldest first, like Eleventy's default order: the RSS plugin reverses it to take the latest
        notes.sort((a, b) => a.date - b.date);
        return notes;
    });

    eleventyConfig.addCollection('photographyJpgs', function () {
        return photographyImages
    });

    eleventyConfig.addPassthroughCopy("assets/");
    eleventyConfig.addPassthroughCopy("robots.txt");

    // Bundle Open Props (classless normalize + design tokens) and KaTeX fonts locally
    eleventyConfig.addPassthroughCopy({
        "node_modules/open-props/open-props.min.css": "assets/vendor/open-props/open-props.min.css",
        "node_modules/open-props/normalize.min.css": "assets/vendor/open-props/normalize.min.css",
        "node_modules/katex/dist/fonts": "assets/css/fonts",
    });

    // Bundle self-hosted IBM Plex Sans & JetBrains Mono woff2 files (latin + latin-ext only)
    const fontFiles = [
        "@fontsource/ibm-plex-sans/files/ibm-plex-sans-latin-400-normal.woff2",
        "@fontsource/ibm-plex-sans/files/ibm-plex-sans-latin-ext-400-normal.woff2",
        "@fontsource/ibm-plex-sans/files/ibm-plex-sans-latin-400-italic.woff2",
        "@fontsource/ibm-plex-sans/files/ibm-plex-sans-latin-ext-400-italic.woff2",
        "@fontsource/ibm-plex-sans/files/ibm-plex-sans-latin-500-normal.woff2",
        "@fontsource/ibm-plex-sans/files/ibm-plex-sans-latin-ext-500-normal.woff2",
        "@fontsource/ibm-plex-sans/files/ibm-plex-sans-latin-600-normal.woff2",
        "@fontsource/ibm-plex-sans/files/ibm-plex-sans-latin-ext-600-normal.woff2",
        "@fontsource/ibm-plex-sans/files/ibm-plex-sans-latin-700-normal.woff2",
        "@fontsource/ibm-plex-sans/files/ibm-plex-sans-latin-ext-700-normal.woff2",
        "@fontsource/jetbrains-mono/files/jetbrains-mono-latin-400-normal.woff2",
        "@fontsource/jetbrains-mono/files/jetbrains-mono-latin-ext-400-normal.woff2",
        "@fontsource/jetbrains-mono/files/jetbrains-mono-latin-400-italic.woff2",
        "@fontsource/jetbrains-mono/files/jetbrains-mono-latin-ext-400-italic.woff2",
        "@fontsource/jetbrains-mono/files/jetbrains-mono-latin-500-normal.woff2",
        "@fontsource/jetbrains-mono/files/jetbrains-mono-latin-ext-500-normal.woff2",
    ];
    for (const file of fontFiles) {
        const basename = file.split("/").pop();
        eleventyConfig.addPassthroughCopy({
            [`node_modules/${file}`]: `assets/vendor/fonts/${basename}`,
        });
    }

    // YYYY-MM-DD for display and sitemap <lastmod>; returns null for missing/unparsable dates
    eleventyConfig.addFilter("isoDate", function (value) {
        if (!value) return null;
        const date = new Date(value);
        return isNaN(date) ? null : date.toISOString().split("T")[0];
    });

    // Normalize note status strings (e.g. "Completed" -> "completed") for CSS classes
    eleventyConfig.addFilter("statusSlug", function (value) {
        if (!value) return "";
        return String(value).trim().toLowerCase().replace(/\s+/g, "-");
    });

    // Estimate reading time in minutes from rendered HTML:
    // ~200 WPM for prose (stripping inline SVG markup) + ~12s per diagram/image
    eleventyConfig.addFilter("readingTime", function (html) {
        if (!html) return 1;
        const source = String(html);

        const svgMatches = source.match(/<svg\b(?![^>]*\bmarkdown-alert-icon\b)[\s\S]*?<\/svg>/gi) || [];
        const imgMatches = source.match(/<img\b[^>]*>/gi) || [];
        const visualCount = svgMatches.length + imgMatches.length;

        const text = source
            .replace(/<svg\b[\s\S]*?<\/svg>/gi, " ")
            .replace(/<script\b[\s\S]*?<\/script>/gi, " ")
            .replace(/<style\b[\s\S]*?<\/style>/gi, " ")
            .replace(/<math\b[\s\S]*?<\/math>/gi, " ")
            .replace(/<[^>]+>/g, " ")
            .replace(/&(?:[a-z]+|#\d+|#x[\da-f]+);/gi, " ");

        const words = (text.match(/[\p{L}\p{N}]+(?:['’-][\p{L}\p{N}]+)*/gu) || []).length;
        const seconds = (words / 200) * 60 + visualCount * 12;
        return Math.max(1, Math.round(seconds / 60));
    });

    // Extract heading outline (H2 + H3, or H3 + H4 if a note has no H2s) from rendered HTML
    eleventyConfig.addFilter("extractToc", function (html) {
        if (!html) return [];
        const decodeEntities = (str) =>
            str
                .replace(/&amp;/g, "&")
                .replace(/&lt;/g, "<")
                .replace(/&gt;/g, ">")
                .replace(/&quot;/g, '"')
                .replace(/&#39;|&apos;/g, "'")
                .replace(/&nbsp;/g, " ");

        const raw = [];
        const headingRe = /<h([234])\b[^>]*\bid="([^"]+)"[^>]*>([\s\S]*?)<\/h\1>/gi;
        let match;
        while ((match = headingRe.exec(String(html))) !== null) {
            const level = Number(match[1]);
            const id = match[2];
            const text = decodeEntities(match[3].replace(/<[^>]+>/g, "")).replace(/\s+/g, " ").trim();
            if (text) raw.push({ level, id, text });
        }

        const hasH2 = raw.some((item) => item.level === 2);
        const primaryLevel = hasH2 ? 2 : 3;
        const secondaryLevel = primaryLevel + 1;

        return raw
            .filter((item) => item.level === primaryLevel || item.level === secondaryLevel)
            .map((item) => ({
                id: item.id,
                text: item.text,
                depth: item.level === primaryLevel ? 1 : 2,
            }));
    });

    // Encapsulated project action links wrapper so Markdown stays free of layout HTML
    eleventyConfig.addPairedShortcode("links", function (content) {
        return `<div class="project-links">\n\n${content.trim()}\n\n</div>`;
    });

    eleventyConfig.addShortcode("githubIcon", function() {
        return `<svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/></svg>`;
    });

    // Single line, so it can sit inside a markdown heading or pill
    eleventyConfig.addShortcode("rssIcon", function() {
        return `<svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><circle cx="2.5" cy="13.5" r="2.5"/><path d="M0 5.5v2.6c4.36 0 7.9 3.54 7.9 7.9h2.6C10.5 10.2 5.8 5.5 0 5.5z"/><path d="M0 0v2.6c7.4 0 13.4 6 13.4 13.4H16C16 7.16 8.84 0 0 0z"/></svg>`;
    });

    eleventyConfig.addPlugin(feedPlugin, {
        type: "rss",
        outputPath: "/feed.xml",
        collection: {
            name: "feed",
            limit: 10,
        },
        metadata: {
            language: "en",
            title: "fabio.earth – Notes",
            subtitle: "Exploring technology and curiosity.",
            base: "https://fabio.earth/",
            author: {
                name: "Fabio Meier",
            },
            copyright: "Copyright © 2025 Fabio Meier",
            generator: "Eleventy + @11ty/eleventy-plugin-rss"
        }
    });


    let md = markdownIt({
        html: true,
        // breaks: true,
        linkify: true
    })
        // Github markdown callouts: note, tip, important, warning, caution
        .use(alertPlugin)
        // LaTeX support
        .use(texmath, {
            engine: katex,
            delimiters: 'dollars',
            katexOptions: { macros: { "\\RR": "\\mathbb{R}" } }
        })
        // Syntax highlighting of code blocks
        .use(await Shiki({
            themes: {
                light: 'catppuccin-latte',
                dark: 'catppuccin-mocha',
            },
            defaultColor: 'light-dark()',
        }));
    // Wrap tables so wide ones scroll horizontally on small screens
    md.renderer.rules.table_open = () => '<div class="table-scroll">\n<table>\n';
    md.renderer.rules.table_close = () => '</table>\n</div>\n';

    // Assign deterministic, unique slug IDs to h2–h4 headings for TOC navigation
    md.core.ruler.push("heading_ids", (state) => {
        const used = new Map();
        const slugify = (text) =>
            String(text)
                .normalize("NFKD")
                .replace(/[\u0300-\u036f]/g, "")
                .toLowerCase()
                .replace(/&/g, " and ")
                .replace(/[^a-z0-9]+/g, "-")
                .replace(/^-+|-+$/g, "") || "section";

        const tokens = state.tokens;
        for (let i = 0; i < tokens.length; i++) {
            const token = tokens[i];
            if (token.type !== "heading_open") continue;
            if (!/^h[2-4]$/.test(token.tag)) continue;
            if (token.attrGet("id")) continue;

            const inline = tokens[i + 1];
            let plain = "";
            if (inline && inline.type === "inline" && Array.isArray(inline.children)) {
                for (const child of inline.children) {
                    if (child.type === "text" || child.type === "code_inline") {
                        plain += child.content;
                    }
                }
            }
            const base = slugify(plain);
            const count = used.get(base) || 0;
            used.set(base, count + 1);
            const id = count === 0 ? base : `${base}-${count + 1}`;
            token.attrSet("id", id);
        }
    });

    eleventyConfig.setLibrary("md", md);
};
