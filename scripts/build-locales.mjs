
import fs from "node:fs/promises";
import path from "node:path";
import { parse } from "yaml";

const root = process.cwd();
const dist = path.join(root, "dist");

const locales = ["fa", "en", "ar"];

const directions = {
    fa: "rtl",
    en: "ltr",
    ar: "rtl"
};

// Original HTML templates
const pages = {
    home: "index.html",
    product: "product.html",
    contact: "contactus.html",
    shop: "shop.html",
    about: "aboutus.html"
};

// Page routes
const pageRoute = {
    home: "",
    product: "product.html",
    contact: "contactus.html",
    shop: "shop.html",
    about: "aboutus.html",

    products: "shop.html",
    contactus: "contactus.html",
    aboutus: "aboutus.html"
};

// Escape translated text
function escapeHTML(value) {
    return String(value)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

// Get nested YAML values
function getValue(object, key) {
    return key.split(".").reduce(
        (result, part) => result?.[part],
        object
    );
}

// Generate URLs
function pageURL(language, route = "") {
    return route
        ? `/${language}/${route}`
        : `/${language}/`;
}

// Read YAML files
async function readLocale(language) {
    const file = path.join(
        root,
        "src",
        "locales",
        `${language}.yaml`
    );

    const content = await fs.readFile(file, "utf8");
    const dictionary = parse(content);

    if (!dictionary || typeof dictionary !== "object") {
        throw new Error(`Invalid YAML file: ${language}.yaml`);
    }

    return dictionary;
}

// Translate HTML
function translate(html, language, dictionary, currentPage) {

    const translatedHTML = html.replace(
        /@@(t|page|url|lang):([^@]+)@@|@@dir@@/g,

        (match, type, value) => {

            // Text direction
            if (match === "@@dir@@") {
                return directions[language];
            }

            // Translation variables
            if (type === "t") {

                const translated = getValue(dictionary, value);

                if (
                    translated === undefined ||
                    translated === null
                ) {
                    throw new Error(
                        `Missing translation: ${language}.${value}`
                    );
                }

                return escapeHTML(translated);
            }

            // Language switcher
            if (type === "page") {

                if (!locales.includes(value)) {
                    throw new Error(
                        `Unknown language: ${value}`
                    );
                }

                return pageURL(
                    value,
                    pageRoute[currentPage]
                );
            }

            // Internal navigation links
            if (type === "url") {

                if (!Object.hasOwn(pageRoute, value)) {
                    throw new Error(
                        `Unknown page URL: ${value}`
                    );
                }

                return pageURL(
                    language,
                    pageRoute[value]
                );
            }

            // Current language
            if (type === "lang" && value === "current") {
                return language;
            }

            throw new Error(
                `Unknown placeholder: ${match}`
            );
        }
    );

    // Check for remaining variables
    const remaining = translatedHTML.match(/@@[^@]+@@/g);

    if (remaining) {
        throw new Error(
            `Unresolved variables in ${language}/${currentPage}: ` +
            remaining.join(", ")
        );
    }

    return translatedHTML;
}

// Load all original HTML files
async function loadPages() {

    const originalPages = {};

    for (const [pageName, fileName] of Object.entries(pages)) {

        const filePath = path.join(dist, fileName);

        try {
            originalPages[pageName] = await fs.readFile(
                filePath,
                "utf8"
            );
        } catch {
            throw new Error(
                `HTML template not found: ${fileName}. ` +
                `Make sure Vite builds this page first.`
            );
        }

        console.log(`Loaded: ${fileName}`);
    }

    return originalPages;
}

// Generate translated pages
async function generatePages(originalPages) {

    for (const language of locales) {

        console.log(`\nProcessing language: ${language}`);

        const dictionary = await readLocale(language);

        const outputDirectory = path.join(dist, language);

        await fs.mkdir(outputDirectory, {
            recursive: true
        });

        for (const [pageName, fileName] of Object.entries(pages)) {

            const originalHTML = originalPages[pageName];

            const translatedHTML = translate(
                originalHTML,
                language,
                dictionary,
                pageName
            );

            const outputPath = path.join(
                outputDirectory,
                fileName
            );

            await fs.writeFile(
                outputPath,
                translatedHTML,
                "utf8"
            );

            console.log(
                `Generated: ${language}/${fileName}`
            );
        }
    }
}

// Root redirect
async function generateRootRedirect() {

    const redirectHTML = `<!DOCTYPE html>
<html lang="fa" dir="rtl">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta http-equiv="refresh" content="0;url=/fa/">
    <link rel="canonical" href="/fa/">
    <title>Amin Shir</title>
</head>
<body>
    <a href="/fa/">صفحه اصلی امین شیر</a>
</body>
</html>`;

    await fs.writeFile(
        path.join(dist, "index.html"),
        redirectHTML,
        "utf8"
    );
}

// Remove original unlocalized pages
async function removeOriginalPages() {

    for (const fileName of Object.values(pages)) {

        if (fileName === "index.html") continue;

        await fs.rm(
            path.join(dist, fileName),
            { force: true }
        );
    }
}

// Main build process
async function main() {

    console.log("\nStarting multilingual build...\n");

    // Read templates before modifying anything
    const originalPages = await loadPages();

    // Generate all language versions
    await generatePages(originalPages);

    // Generate root redirect
    await generateRootRedirect();

    // Remove unlocalized HTML pages
    await removeOriginalPages();

    console.log("\n--------------------------------");
    console.log("Multilingual build completed!");
    console.log("Generated 15 translated pages.");
    console.log("--------------------------------\n");
}

main().catch(error => {
    console.error("\nBUILD ERROR:");
    console.error(error.message);
    process.exit(1);
});
