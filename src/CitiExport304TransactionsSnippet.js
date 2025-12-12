(async function citiExport() {
    const originalLog = console.log;
    
    // Helper functions
    function waitForElement(selector, timeout = 5000) {
        return new Promise((resolve, reject) => {
            const startTime = Date.now();
            
            const checkElement = () => {
                const element = document.querySelector(selector);
                if (element) {
                    resolve(element);
                } else if (Date.now() - startTime > timeout) {
                    reject(new Error(`Timeout waiting for: ${selector}`));
                } else {
                    setTimeout(checkElement, 100);
                }
            };
            
            checkElement();
        });
    }
    
    const wait = (ms) => new Promise(resolve => setTimeout(resolve, ms));
    
    function log(message, type = 'info') {
        const symbols = {
            info: 'ℹ️',
            success: '✅',
            error: '❌',
            start: '🚀'
        };
        const output = `${symbols[type]} ${message}`;
        originalLog(output);
        // Also try this method
        setTimeout(() => originalLog(output), 0);
    }
    
    try {
        log('Citi Export Automation Starting...', 'start');
        originalLog('');
        
        // STEP 1: Select "Year to date" from Time Period dropdown
        log('Step 1: Opening Time Period dropdown...');
        
        const timePeriodButton = await waitForElement(
            '#ums-timePeriodDropdown-mobile, button[aria-labelledby="timePeriodDropdown-mobile"]'
        );
        
        if (!timePeriodButton) {
            throw new Error('Could not find Time Period dropdown button');
        }
        
        timePeriodButton.click();
        log('Clicked Time Period dropdown', 'success');
        await wait(500);
        
        // Find and click "Year to date"
        log('Selecting "Year to date"...');
        
        let yearToDateOption = null;
        const options = document.querySelectorAll('li[role="option"]');
        for (const option of options) {
            if (option.textContent.trim() === 'Year to date') {
                yearToDateOption = option;
                break;
            }
        }
        
        if (!yearToDateOption) {
            throw new Error('Could not find "Year to date" option');
        }
        
        yearToDateOption.click();
        log('Selected "Year to date"', 'success');
        await wait(800);
        
        // STEP 2: Click Export button
        log('Step 2: Looking for Export button...');
        
        let exportButton = null;
        const buttons = document.querySelectorAll('button.header-button');
        for (const button of buttons) {
            if (button.textContent.includes('Export') && 
                button.querySelector('cds-icon[name="057-download"]')) {
                exportButton = button;
                break;
            }
        }
        
        if (!exportButton) {
            throw new Error('Could not find Export button');
        }
        
        exportButton.click();
        log('Clicked Export button', 'success');
        await wait(1000);
        
        // STEP 3: Click blue Export button in dialog
        log('Step 3: Looking for Export dialog button...');
        
        const exportDialogButton = await waitForElement(
            'button.export-button.cds-cta-primary, button.ums-footer-primary-button'
        );
        
        if (!exportDialogButton) {
            throw new Error('Could not find blue Export button in dialog');
        }
        
        exportDialogButton.click();
        log('Clicked Export button in dialog', 'success');
        await wait(1500);
        
        originalLog('');
        log('🎉 EXPORT COMPLETE! 🎉', 'success');
        log('📥 CSV file downloaded to Downloads folder', 'success');
        log('💡 Close the "Done!" dialog manually when ready', 'info');
        
        return 'Export completed successfully!';
        
    } catch (error) {
        originalLog('');
        log(`Error: ${error.message}`, 'error');
        originalLog('');
        log('💡 Troubleshooting tips:', 'info');
        originalLog('   - Ensure you are logged in and on the "Your Activity" page');
        originalLog('   - Try refreshing the page and running again');
        originalLog('   - Check if the page layout has changed');
        
        return `Export failed: ${error.message}`;
    }
})();