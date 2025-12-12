(async () => {
    console.log("▶ Starting Chase Activity Downloader…");

    // --- Utility helpers ---
    const delay = (ms) => new Promise(res => setTimeout(res, ms));

    async function waitFor(selector, timeout = 8000) {
        const start = performance.now();
        while (performance.now() - start < timeout) {
            const el = document.querySelector(selector);
            if (el) return el;
            await delay(80);
        }
        throw new Error(`Timeout waiting for: ${selector}`);
    }

    // --- STEP 1: Click the "Download Activity" icon/button ---
    console.log("⏳ Waiting for main download button…");
    const dlButton = await waitFor("#quick-action-download-activity-tooltip");
    dlButton.click();
    console.log("✔ Clicked: Download Activity");
    await delay(700);

    // --- STEP 2: Scroll dialog to force lazy-loaded elements to render ---
    console.log("⏳ Waiting for download dialog…");
    const dialog = await waitFor("div[role='dialog']");
    console.log("✔ Dialog found. Scrolling to force render…");

    dialog.scrollTop = dialog.scrollHeight;
    await delay(500);

    // As backup, scroll viewport too
    window.scrollTo(0, document.body.scrollHeight);
    await delay(400);
    window.scrollTo(0, document.body.scrollHeight);
    await delay(400);

    // --- STEP 3: Select "Year to date" in the Activity dropdown ---
    console.log("⏳ Waiting for Activity dropdown…");
    const activitySelect = await waitFor("#select-downloadActivityOptionId");
    activitySelect.click();
    console.log("✔ Opened Activity dropdown.");
    await delay(400);

    // Click the "Year to date" option inside shadowRoot
    console.log("⏳ Looking for 'Year to date' option…");
    const ytOption = [...document.querySelectorAll("mds-select-option[label='Year to date']")]
        .find(opt => opt.shadowRoot);

    if (!ytOption) throw new Error("Could not find 'Year to date' option.");

    ytOption.shadowRoot.querySelector(".option").click();
    console.log("✔ Selected: Year to date");
    await delay(500);

    // --- STEP 4: Click the blue DOWNLOAD button ---
    console.log("⏳ Searching for final Download button…");
    const downloadBtn = [...document.querySelectorAll("button.button--primary")]
        .find(b => b.innerText.trim() === "Download");

    if (!downloadBtn) throw new Error("Could not locate the blue Download button.");

    downloadBtn.click();
    console.log("✔ Download started!");

    console.log("🎉 Script complete.");
})();
