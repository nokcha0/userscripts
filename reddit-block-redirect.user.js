// ==UserScript==
// @name         Reddit Blocked Page Redirect
// @namespace    reddit-block-redirect
// @version      1.1
// @updateURL    https://raw.githubusercontent.com/nokcha0/userscripts/main/reddit-block-redirect.user.js
// @downloadURL  https://raw.githubusercontent.com/nokcha0/userscripts/main/reddit-block-redirect.user.js
// @description  Redirect to Redlib when it detects a Reddit blocked page
// @match        https://reddit.com/*
// @match        https://www.reddit.com/*
// @match        https://old.reddit.com/*
// @match        https://new.reddit.com/*
// @grant        none
// @run-at       document-idle
// ==/UserScript==

(function () {
    'use strict';

    const BLOCK_MESSAGE = "You've been blocked by network security.";

    if (!document.body || !document.body.innerText.includes(BLOCK_MESSAGE)) {
        return;
    }

    const button = document.createElement('button');
    button.textContent = 'Open in Redlib';

    button.style.cssText = `
        position: static !important;

        display: flex !important;
        align-items: center !important;
        justify-content: center !important;
        text-align: center !important;

        box-sizing: border-box !important;

        padding: 8px 12px !important;
        margin: 0 !important;

        background: #dc2626 !important;
        color: #ffffff !important;

        border: 1px solid #b91c1c !important;
        border-radius: 7px !important;

        font-family:
            -apple-system,
            BlinkMacSystemFont,
            "Segoe UI",
            Arial,
            sans-serif !important;

        font-size: 13px !important;
        font-weight: 500 !important;
        line-height: 1 !important;

        white-space: nowrap !important;

        cursor: pointer !important;

        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08) !important;
    `;

    button.addEventListener('mouseenter', () => {
        button.style.setProperty('background', '#b91c1c', 'important');
    });

    button.addEventListener('mouseleave', () => {
        button.style.setProperty('background', '#dc2626', 'important');
    });

    button.addEventListener('click', () => {
        const newURL = new URL(window.location.href);

        newURL.hostname = 'redlib.catsarch.com';

        window.location.href = newURL.href;
    });

    const buttonRow = document.createElement('div');
    buttonRow.style.cssText = `
        display: flex !important;
        justify-content: center !important;
        width: 100% !important;
        flex-basis: 100% !important;
        margin-top: 16px !important;
    `;
    buttonRow.appendChild(button);

    const controls = Array.from(document.querySelectorAll('a, button, [role="button"]'));
    const label = (element) => element.textContent.trim().replace(/\s+/g, ' ').toLowerCase();
    const loginButton = controls.find((element) => /^(log in|login)$/.test(label(element)));
    const ticketButton = controls.find((element) => label(element) === 'file a ticket');

    if (loginButton && ticketButton) {
        let buttonGroup = loginButton.parentElement;
        while (buttonGroup && !buttonGroup.contains(ticketButton)) {
            buttonGroup = buttonGroup.parentElement;
        }

        if (buttonGroup && buttonGroup !== document.body && buttonGroup !== document.documentElement) {
            buttonGroup.after(buttonRow);
            return;
        }
    }

    document.body.appendChild(buttonRow);
})();
