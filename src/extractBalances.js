(function extractBalances() {
  console.log('%c=== EXTRACTING ACCOUNT BALANCES ===', 'color: blue; font-weight: bold');
  
  try {
    // Find Current Balance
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
    
    // Find Last Statement Balance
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
    
    // Create the balance data object
    const balanceData = {
      "currentBalance": currentBalance,
      "lastStatementBalance": lastStatementBalance
    };
    
    // Log the final object
    console.log('\n%c📊 BALANCE DATA OBJECT:', 'color: green; font-weight: bold; font-size: 14px');
    console.log(balanceData);
    console.log('\n%c✅ EXTRACTION COMPLETE!', 'color: green; font-weight: bold');
    
    return balanceData;
    
  } catch (error) {
    console.error('❌ Error extracting balances:', error.message);
    console.error(error);
    return null;
  }
})();