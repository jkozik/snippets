// ===========================================
// Citibank Balance Extractor
// ===========================================
// Extracts Current Balance & Last Statement Balance
// from Citibank credit card dashboard and copies as JSON to clipboard
//
// Usage:
// 1. Log into Citibank (including 2FA)
// 2. Navigate to credit card dashboard
// 3. Run this snippet in browser console or as a saved DevTools snippet
// 4. JSON with both balances will be copied to clipboard
//
// Author: Created with Claude Code
// Date: 2025-12-05
// ===========================================

(function() {
    try {
        // Dates
        const dt = new Date();
        const MM = (dt.getMonth() + 1).toString().padStart(2, "0");
        const DD = dt.getDate().toString().padStart(2, "0");
        const MMDD = MM+DD;
        
        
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


        // Convert to pretty-printed JSON string
        const jsonString = JSON.stringify(balanceData, null, 2);        

        var createJEsJson = `[
            {"line":"${MMDD},-140,-${currentBalance};301-,AcctBal * -1","mmdd":"${MMDD}","acctamt":[{"acct":"140","amt":"-${currentBalance}"}],"cract":"301","desc":"AcctBal * -1"},
            {"line":"${MMDD},-140,${lastStatementBalance};301-,StmtBal","mmdd":"${MMDD}","acctamt":[{"acct":"140","amt":"${lastStatementBalance}"}],"cract":"301","desc":"StmtBal"},
            {"line":"${MMDD},-140,-${lastStatementBalance};301-,StmtBal * -1","mmdd":"${MMDD}","acctamt":[{"acct":"140","amt":"-${lastStatementBalance}"}],"cract":"301","desc":"StmtBal * -1"},
            {"line":"${MMDD},-140,${currentBalance};301-,AcctBal","mmdd":"${MMDD}","acctamt":[{"acct":"140","amt":"${currentBalance}"}],"cract":"301","desc":"AcctBal"}
            ]
            `

        // Copy to clipboard using old-school method (more reliable on banking sites)
        const textarea = document.createElement('textarea');
        textarea.value = createJEsJson;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();

        let success = false;
        try {
            success = document.execCommand('copy');
        } catch (err) {
            success = false;
        }

        document.body.removeChild(textarea);

        if (success) {
            alert('✅ SUCCESS! Balance data copied to clipboard:\n\n' + jsonString + createJEsJson);
        } else {
            alert('❌ Copy failed. Here is your data:\n\n' + jsonString + createJEsJson);
        }

    } catch (error) {
        alert('❌ Error: ' + error.message);
    }
})();






