"use strict";

// --- DOM Selection (getElementById and querySelector — matching class examples) ---
var searchButton = document.querySelector(".wiki-search input[type='button']");
var searchInput = document.querySelector(".wiki-search input[type='text']");
var wikiArticle = document.querySelector(".wiki-article");
var footerEl = document.querySelector("footer");
var bodyEl = document.querySelector("body");
var headerEl = document.querySelector("header");
var mainEl = document.querySelector("main");
var wikiLogo = document.querySelector(".wiki-logo");

// Radio buttons by ID
var tsSmall = document.getElementById("ts-small");
var tsStandard = document.getElementById("ts-standard");
var tsLarge = document.getElementById("ts-large");

var clLight = document.getElementById("cl-light");
var clDark = document.getElementById("cl-dark");


// ========================================
// LISTENER 1: Search Button Click
// addEventListener, innerHTML change, CSS style change
// ========================================
searchButton.addEventListener("click", function () {
    var searchTerm = searchInput.value.trim();

    if (searchTerm === "") {
        // Change innerHTML
        footerEl.innerHTML = "<small>Please enter a search term.</small>";
        // Change CSS style
        footerEl.style.backgroundColor = "#fff3cd";
        footerEl.style.padding = "12px 20px";
        return;
    }

    var articleText = wikiArticle.innerText.toLowerCase();

    if (articleText.includes(searchTerm.toLowerCase())) {
        // Change innerHTML — found
        footerEl.innerHTML = "<small><b>Search result:</b> \"" + searchTerm + "\" was found on this page.</small>";
        footerEl.style.backgroundColor = "#d1ecf1";
        footerEl.style.padding = "12px 20px";
    } else {
        // Change innerHTML — not found
        footerEl.innerHTML = "<small><b>Search result:</b> \"" + searchTerm + "\" was not found.</small>";
        footerEl.style.backgroundColor = "#f8d7da";
        footerEl.style.padding = "12px 20px";
    }
});


// ========================================
// LISTENER 2: Text Size Radio Buttons
// querySelectorAll, forEach, addEventListener, style.fontSize
// ========================================
var textSizeRadios = document.querySelectorAll("input[name='ts']");
textSizeRadios.forEach(function (radio) {
    radio.addEventListener("click", function () {
        if (tsSmall.checked) {
            wikiArticle.style.fontSize = "12px";
        } else if (tsLarge.checked) {
            wikiArticle.style.fontSize = "18px";
        } else {
            wikiArticle.style.fontSize = "14px";
        }
    });
});


// ========================================
// LISTENER 3: Dark / Light Mode Toggle
// classList.add, classList.remove, 5+ CSS style alterations, innerHTML change
// ========================================
var colorRadios = document.querySelectorAll("input[name='cl']");
colorRadios.forEach(function (radio) {
    radio.addEventListener("click", function () {
        if (clDark.checked) {
            // --- Add CSS class ---
            bodyEl.classList.add("dark-mode");

            // --- CSS style alterations (7 total) ---
            bodyEl.style.backgroundColor = "#1b1b2f";        // 1 - body background
            bodyEl.style.color = "#d4d4d4";                   // 2 - body text color
            headerEl.style.backgroundColor = "#162447";        // 3 - header background
            headerEl.style.borderColor = "#1f4068";            // 4 - header border
            mainEl.style.backgroundColor = "#162447";          // 5 - main background
            mainEl.style.borderColor = "#1f4068";              // 6 - main border
            footerEl.style.borderColor = "#1f4068";            // 7 - footer border

            // --- Change innerHTML ---
            wikiLogo.innerHTML = "<b>WIKIPEDIA</b><br><small>Dark Mode Active</small>";

        } else {
            // --- Remove CSS class ---
            bodyEl.classList.remove("dark-mode");

            // --- Restore original CSS styles ---
            bodyEl.style.backgroundColor = "#f8f9fa";
            bodyEl.style.color = "#202122";
            headerEl.style.backgroundColor = "#ffffff";
            headerEl.style.borderColor = "#a2a9b1";
            mainEl.style.backgroundColor = "#ffffff";
            mainEl.style.borderColor = "#a2a9b1";
            footerEl.style.borderColor = "#a2a9b1";

            // --- Restore innerHTML ---
            wikiLogo.innerHTML = "<b>WIKIPEDIA</b><br><small>The Free Encyclopedia</small>";
        }
    });
});
