(async function chaseCheckingDownload() {
    console.log('%c🏦 CHASE CHECKING ACCOUNT DOWNLOAD 🏦', 'color: purple; font-weight: bold; font-size: 16px');
    console.log('%cStarting automated download process...', 'color: blue');
    
    try {
      // ========== STEP 1 & 2: Click Download Icon ==========
      console.log('\n%c=== STEP 1 & 2: Click Download Icon ===', 'color: blue; font-weight: bold');
      
      console.log('1️⃣ Looking for download icon button...');
      const downloadIcon = document.querySelector('button[data-testid="quick-action-download-activity-tooltip-button"]');
      
      if (!downloadIcon) {
        console.error('❌ Download button not found');
        return;
      }
      
      console.log('✅ Found download button');
      downloadIcon.click();
      console.log('✅ Clicked download button');
      
      // Wait for dialog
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
      console.log('%c✅ STEPS 1 & 2 COMPLETE!', 'color: green; font-weight: bold');
      
      // ========== STEP 3: Select "Choose a date range" ==========
      console.log('\n%c=== STEP 3: Select "Choose a date range" ===', 'color: blue; font-weight: bold');
      
      console.log('1️⃣ Found Activity dropdown');
      
      const shadowRoot3 = dialogDropdown.shadowRoot;
      if (!shadowRoot3) {
        console.error('❌ Shadow root not found');
        return;
      }
      
      const dropdownButton3 = shadowRoot3.querySelector('button');
      if (!dropdownButton3) {
        console.error('❌ Dropdown button not found');
        return;
      }
      
      console.log('✅ Found dropdown button:', dropdownButton3.textContent.trim());
      dropdownButton3.click();
      console.log('✅ Clicked dropdown button');
      
      console.log('2️⃣ Waiting for dropdown menu to render...');
      await new Promise(resolve => setTimeout(resolve, 500));
      
      console.log('3️⃣ Looking for "Choose a date range" option...');
      const allOptions = document.querySelectorAll('mds-select-option');
      console.log(`Found ${allOptions.length} option elements`);
      
      let dateRangeOption = null;
      
      for (const option of allOptions) {
        const value = option.getAttribute('value');
        
        if (value === 'DATE_RANGE') {
          dateRangeOption = option;
          console.log('✅ Found "Choose a date range" option');
          break;
        }
      }
      
      if (!dateRangeOption) {
        console.error('❌ "Choose a date range" option not found');
        return;
      }
      
      console.log('4️⃣ Clicking "Choose a date range"...');
      const optionShadowRoot = dateRangeOption.shadowRoot;
      
      if (!optionShadowRoot) {
        console.error('❌ Option shadow root not found');
        return;
      }
      
      const clickableDiv = optionShadowRoot.querySelector('.option');
      
      if (!clickableDiv) {
        console.error('❌ Clickable div not found in option shadow root');
        return;
      }
      
      clickableDiv.click();
      console.log('✅ Clicked "Choose a date range"');
      
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      console.log('%c✅ STEP 3 COMPLETE!', 'color: green; font-weight: bold');
      
      // ========== STEP 4: Fill Dates + Download ==========
      console.log('\n%c=== STEP 4: Fill Dates + Download ===', 'color: blue; font-weight: bold');
      
      // Calculate dates
      const today = new Date();
      const currentMonth = today.getMonth(); // 0-11 (0=Jan, 1=Feb)
      const currentYear = today.getFullYear();
      
      // If Jan (0) or Feb (1), use previous year for "From" date
      const fromYear = (currentMonth === 0 || currentMonth === 1) ? currentYear - 1 : currentYear;
      const fromDate = `1/1/${fromYear}`;
      
      // Format today's date as m/d/yyyy
      const toDate = `${today.getMonth() + 1}/${today.getDate()}/${currentYear}`;
      
      console.log('📅 Calculated dates:');
      console.log(`   From: ${fromDate}`);
      console.log(`   To: ${toDate}`);
      
      // Fill "From" date field (nested shadow DOM)
      console.log('\n1️⃣ Filling "From" date field...');
      const fromDatepicker = document.querySelector('mds-datepicker#accountActivityFromDate');
      
      if (!fromDatepicker) {
        console.error('❌ From date picker not found');
        return;
      }
      
      const fromShadowRoot1 = fromDatepicker.shadowRoot;
      if (!fromShadowRoot1) {
        console.error('❌ From date picker shadow root not found');
        return;
      }
      
      const fromTextInput = fromShadowRoot1.querySelector('mds-text-input');
      if (!fromTextInput) {
        console.error('❌ From mds-text-input not found');
        return;
      }
      
      const fromShadowRoot2 = fromTextInput.shadowRoot;
      if (!fromShadowRoot2) {
        console.error('❌ From mds-text-input shadow root not found');
        return;
      }
      
      const fromInput = fromShadowRoot2.querySelector('input');
      if (!fromInput) {
        console.error('❌ From input not found');
        return;
      }
      
      console.log('✅ Found "From" input field');
      fromInput.value = fromDate;
      fromInput.dispatchEvent(new Event('input', { bubbles: true }));
      fromInput.dispatchEvent(new Event('change', { bubbles: true }));
      console.log(`✅ Set "From" date to: ${fromDate}`);
      
      // Fill "To" date field (nested shadow DOM)
      console.log('\n2️⃣ Filling "To" date field...');
      const toDatepicker = document.querySelector('mds-datepicker#accountActivityToDate');
      
      if (!toDatepicker) {
        console.error('❌ To date picker not found');
        return;
      }
      
      const toShadowRoot1 = toDatepicker.shadowRoot;
      if (!toShadowRoot1) {
        console.error('❌ To date picker shadow root not found');
        return;
      }
      
      const toTextInput = toShadowRoot1.querySelector('mds-text-input');
      if (!toTextInput) {
        console.error('❌ To mds-text-input not found');
        return;
      }
      
      const toShadowRoot2 = toTextInput.shadowRoot;
      if (!toShadowRoot2) {
        console.error('❌ To mds-text-input shadow root not found');
        return;
      }
      
      const toInput = toShadowRoot2.querySelector('input');
      if (!toInput) {
        console.error('❌ To input not found');
        return;
      }
      
      console.log('✅ Found "To" input field');
      toInput.value = toDate;
      toInput.dispatchEvent(new Event('input', { bubbles: true }));
      toInput.dispatchEvent(new Event('change', { bubbles: true }));
      console.log(`✅ Set "To" date to: ${toDate}`);
      
      await new Promise(resolve => setTimeout(resolve, 500));
      
      // Click Download button
      console.log('\n3️⃣ Clicking Download button...');
      const downloadButton = document.querySelector('mds-button#download');
      
      if (!downloadButton) {
        console.error('❌ Download button not found');
        return;
      }
      
      console.log('✅ Found Download button');
      
      const downloadShadowRoot = downloadButton.shadowRoot;
      if (!downloadShadowRoot) {
        console.error('❌ Download button shadow root not found');
        return;
      }
      
      const btn = downloadShadowRoot.querySelector('button');
      if (!btn) {
        console.error('❌ Button not found in download shadow root');
        return;
      }
      
      console.log('✅ Found button in shadow root');
      btn.click();
      console.log('✅ Clicked Download button');
      
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      console.log('%c✅ STEP 4 COMPLETE!', 'color: green; font-weight: bold');
      
      // ========== SUCCESS ==========
      console.log('\n%c🎉🎉🎉 ALL STEPS COMPLETE! 🎉🎉🎉', 'color: purple; font-weight: bold; font-size: 18px');
      console.log('%c✅ CSV file downloaded to your Downloads folder!', 'color: green; font-weight: bold; font-size: 14px');
      console.log(`%c📅 Date range: ${fromDate} to ${toDate}`, 'color: blue; font-weight: bold');
      
    } catch (error) {
      console.error('%c❌ ERROR:', 'color: red; font-weight: bold', error.message);
      console.error(error);
    }
  })();