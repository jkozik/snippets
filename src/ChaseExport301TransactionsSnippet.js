(async function chaseCompleteAutomation() {
    console.log('%c🚀 CHASE AUTOMATION: BALANCES + DOWNLOAD 🚀', 'color: purple; font-weight: bold; font-size: 16px');
    
    try {
      // ========== EXTRACT BALANCES FIRST ==========
      console.log('\n%c=== EXTRACTING ACCOUNT BALANCES ===', 'color: blue; font-weight: bold');
      
      console.log('1️⃣ Looking for Current Balance...');
      const currentBalanceContainer = document.querySelector('[data-testid="currentBalance"]');
      const currentBalanceSpan = currentBalanceContainer?.querySelector('span[data-testid="dataItem-value"]');
      const currentBalanceRaw = currentBalanceSpan?.textContent.trim() || null;
      const currentBalance = currentBalanceRaw ? currentBalanceRaw.replace(/[$,]/g, '') : null;
      
      if (currentBalance) {
        console.log('✅ Current Balance:', currentBalance);
      } else {
        console.error('❌ Current Balance not found');
      }
      
      console.log('2️⃣ Looking for Last Statement Balance...');
      const lastStatementBalanceContainer = document.querySelector('[data-testid="lastStatementBalance"]');
      const lastStatementBalanceSpan = lastStatementBalanceContainer?.querySelector('span[data-testid="dataItem-value"]');
      const lastStatementBalanceRaw = lastStatementBalanceSpan?.textContent.trim() || null;
      const lastStatementBalance = lastStatementBalanceRaw ? lastStatementBalanceRaw.replace(/[$,]/g, '') : null;
      
      if (lastStatementBalance) {
        console.log('✅ Last Statement Balance:', lastStatementBalance);
      } else {
        console.error('❌ Last Statement Balance not found');
      }
      
      const balanceData = {
        "currentBalance": currentBalance,
        "lastStatementBalance": lastStatementBalance
      };
      
      console.log('\n%c📊 BALANCE DATA:', 'color: green; font-weight: bold; font-size: 14px');
      console.log(balanceData);
      
      // ========== STEP 1: Select "Year to date" from Main Dropdown ==========
      console.log('\n%c=== STEP 1: Select Year to Date ===', 'color: blue; font-weight: bold');
      
      console.log('1️⃣ Looking for main dropdown...');
      const mainDropdown = document.querySelector('mds-select[data-testid="ACTIVITY-header"]');
      
      if (!mainDropdown) {
        console.error('❌ Main dropdown not found');
        return;
      }
      
      console.log('✅ Found main dropdown');
      
      const shadowRoot1 = mainDropdown.shadowRoot;
      if (!shadowRoot1) {
        console.error('❌ Shadow root not found');
        return;
      }
      
      const dropdownButton1 = shadowRoot1.querySelector('button');
      if (!dropdownButton1) {
        console.error('❌ Dropdown button not found in shadow root');
        return;
      }
      
      console.log('✅ Found dropdown button:', dropdownButton1.textContent.trim());
      dropdownButton1.click();
      console.log('✅ Clicked dropdown button');
      
      console.log('2️⃣ Waiting for dropdown menu to render...');
      await new Promise(resolve => setTimeout(resolve, 500));
      
      console.log('3️⃣ Looking for "Year to date" option...');
      const allOptions1 = document.querySelectorAll('mds-select-option');
      console.log(`Found ${allOptions1.length} option elements`);
      
      let yearToDateOption1 = null;
      
      for (const option of allOptions1) {
        const label = option.getAttribute('label');
        
        if (label === 'Year to date') {
          yearToDateOption1 = option;
          console.log('✅ Found "Year to date" option');
          break;
        }
      }
      
      if (!yearToDateOption1) {
        console.error('❌ "Year to date" option not found');
        return;
      }
      
      console.log('4️⃣ Clicking "Year to date"...');
      const optionShadowRoot1 = yearToDateOption1.shadowRoot;
      
      if (!optionShadowRoot1) {
        console.error('❌ Option shadow root not found');
        return;
      }
      
      const clickableDiv1 = optionShadowRoot1.querySelector('.option');
      
      if (!clickableDiv1) {
        console.error('❌ Clickable div not found in option shadow root');
        return;
      }
      
      clickableDiv1.click();
      console.log('✅ Clicked "Year to date"');
      
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      console.log('%c✅ STEP 1 COMPLETE!', 'color: green; font-weight: bold');
      
      // ========== STEP 2: Click Download Icon ==========
      console.log('\n%c=== STEP 2: Click Download Icon ===', 'color: blue; font-weight: bold');
      
      console.log('1️⃣ Looking for download icon button...');
      const downloadIcon = document.querySelector('button[data-testid="quick-action-download-activity-tooltip-button"]');
      
      if (!downloadIcon) {
        console.error('❌ Download button not found');
        return;
      }
      
      console.log('✅ Found download button');
      downloadIcon.click();
      console.log('✅ Clicked download button');
      
      // ========== WAIT FOR DIALOG TO APPEAR ==========
      console.log('2️⃣ Waiting for download dialog to fully render...');
      
      let dialogDropdown = null;
      let attempts = 0;
      const maxAttempts = 20;
      
      while (!dialogDropdown && attempts < maxAttempts) {
        await new Promise(resolve => setTimeout(resolve, 500));
        dialogDropdown = document.querySelector('mds-select#downloadActivityOptionId');
        attempts++;
        if (!dialogDropdown) {
          console.log(`  Waiting... (attempt ${attempts}/${maxAttempts})`);
        }
      }
      
      if (!dialogDropdown) {
        console.error('❌ Dialog did not appear after 10 seconds');
        return;
      }
      
      console.log('✅ Dialog fully rendered');
      console.log('%c✅ STEP 2 COMPLETE!', 'color: green; font-weight: bold');
      
      // ========== STEP 3: Select "Year to date" in Dialog ==========
      console.log('\n%c=== STEP 3: Select Year to Date in Dialog ===', 'color: blue; font-weight: bold');
      
      console.log('1️⃣ Found dialog Activity dropdown');
      
      const shadowRoot3 = dialogDropdown.shadowRoot;
      if (!shadowRoot3) {
        console.error('❌ Shadow root not found');
        return;
      }
      
      const dropdownButton3 = shadowRoot3.querySelector('button');
      if (!dropdownButton3) {
        console.error('❌ Dropdown button not found in shadow root');
        return;
      }
      
      console.log('✅ Found dropdown button:', dropdownButton3.textContent.trim());
      dropdownButton3.click();
      console.log('✅ Clicked dropdown button');
      
      console.log('2️⃣ Waiting for dropdown menu to render...');
      await new Promise(resolve => setTimeout(resolve, 500));
      
      console.log('3️⃣ Looking for "Year to date" option...');
      const allOptions3 = document.querySelectorAll('mds-select-option');
      console.log(`Found ${allOptions3.length} option elements`);
      
      let yearToDateOption3 = null;
      
      for (const option of allOptions3) {
        const label = option.getAttribute('label');
        
        if (label === 'Year to date') {
          yearToDateOption3 = option;
          console.log('✅ Found "Year to date" option');
          break;
        }
      }
      
      if (!yearToDateOption3) {
        console.error('❌ "Year to date" option not found');
        return;
      }
      
      console.log('4️⃣ Clicking "Year to date"...');
      const optionShadowRoot3 = yearToDateOption3.shadowRoot;
      
      if (!optionShadowRoot3) {
        console.error('❌ Option shadow root not found');
        return;
      }
      
      const clickableDiv3 = optionShadowRoot3.querySelector('.option');
      
      if (!clickableDiv3) {
        console.error('❌ Clickable div not found in option shadow root');
        return;
      }
      
      clickableDiv3.click();
      console.log('✅ Clicked "Year to date"');
      
      await new Promise(resolve => setTimeout(resolve, 500));
      
      console.log('%c✅ STEP 3 COMPLETE!', 'color: green; font-weight: bold');
      
      // ========== STEP 4: Click Download Button ==========
      console.log('\n%c=== STEP 4: Click Download Button ===', 'color: blue; font-weight: bold');
      
      console.log('1️⃣ Looking for Download button...');
      const downloadButton = document.querySelector('mds-button#download');
      
      if (!downloadButton) {
        console.error('❌ Download button not found');
        return;
      }
      
      console.log('✅ Found Download button');
      
      const shadowRoot4 = downloadButton.shadowRoot;
      if (!shadowRoot4) {
        console.error('❌ Shadow root not found');
        return;
      }
      
      const btn4 = shadowRoot4.querySelector('button');
      if (!btn4) {
        console.error('❌ Button not found in shadow root');
        return;
      }
      
      console.log('✅ Found button in shadow root:', btn4.textContent.trim());
      
      console.log('2️⃣ Clicking Download button...');
      btn4.click();
      console.log('✅ Clicked Download button');
      
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      console.log('%c✅ STEP 4 COMPLETE!', 'color: green; font-weight: bold');
      
      // ========== SUCCESS SUMMARY ==========
      console.log('\n%c🎉🎉🎉 ALL STEPS COMPLETE! 🎉🎉🎉', 'color: purple; font-weight: bold; font-size: 18px');
      console.log('%c✅ CSV file downloaded to your Downloads folder!', 'color: green; font-weight: bold; font-size: 14px');
      console.log('\n%c📊 FINAL BALANCE DATA:', 'color: green; font-weight: bold; font-size: 14px');
      console.log(balanceData);
      
    } catch (error) {
      console.error('%c❌ ERROR:', 'color: red; font-weight: bold', error.message);
      console.error(error);
    }
  })();