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
        // Selectors for balance elements
        const currentBalanceEl = document.querySelector('#cardsBalanceTile .current-balance');
        const lastStatementEl = document.querySelectorAll('.balance-amount')[0];

        // Validate elements exist
        if (!currentBalanceEl) {
            alert('❌ Could not find Current Balance element');
            return;
        }
        if (!lastStatementEl) {
            alert('❌ Could not find Last Statement Balance element');
            return;
        }

        // Clean amount: remove $, commas, and whitespace
        const cleanAmount = (text) => {
            return text.trim().replace(/[$,]/g, '');
        };

        // Extract the balance values
        const currentBalance = cleanAmount(currentBalanceEl.textContent);
        const lastStatementBalance = cleanAmount(lastStatementEl.textContent);

        // Create JSON object
        const balanceData = {
            "currentBalance": currentBalance,
            "lastStatementBalance": lastStatementBalance
        };
        // Convert to pretty-printed JSON string
        const jsonString = JSON.stringify(balanceData, null, 2);        

        var createJEsJson = `[
            {"line":"${MMDD},-140,-${currentBalance};304-,AcctBal * -1","mmdd":"${MMDD}","acctamt":[{"acct":"140","amt":"-${currentBalance}"}],"cract":"304","desc":"AcctBal * -1"},
            {"line":"${MMDD},-140,${lastStatementBalance};304-,StmtBal","mmdd":"${MMDD}","acctamt":[{"acct":"140","amt":"${lastStatementBalance}"}],"cract":"304","desc":"StmtBal"},
            {"line":"${MMDD},-140,-${lastStatementBalance};304-,StmtBal * -1","mmdd":"${MMDD}","acctamt":[{"acct":"140","amt":"-${lastStatementBalance}"}],"cract":"304","desc":"StmtBal * -1"},
            {"line":"${MMDD},-140,${currentBalance};304-,AcctBal","mmdd":"${MMDD}","acctamt":[{"acct":"140","amt":"${currentBalance}"}],"cract":"304","desc":"AcctBal"}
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



var dt = new Date();
var MM = (dt.getMonth() + 1).toString().padStart(2, "0");
var DD = dt.getDate().toString().padStart(2, "0");
var MMDD = MM+DD;

var createJEsJson = `[
{"line":"${MMDD},-140,-${currentBalanceAmount};304-,AcctBal * -1","mmdd":"${MMDD}","acctamt":[{"acct":"140","amt":"-${currentBalanceAmount}"}],"cract":"304","desc":"AcctBal * -1"},
{"line":"${MMDD},-140,${statementBalanceAmount};304-,StmtBal","mmdd":"${MMDD}","acctamt":[{"acct":"140","amt":"${statementBalanceAmount}"}],"cract":"304","desc":"StmtBal"},
{"line":"${MMDD},-140,-${statementBalanceAmount};304-,StmtBal * -1","mmdd":"${MMDD}","acctamt":[{"acct":"140","amt":"-${statementBalanceAmount}"}],"cract":"304","desc":"StmtBal * -1"},
{"line":"${MMDD},-140,${currentBalanceAmount};304-,AcctBal","mmdd":"${MMDD}","acctamt":[{"acct":"140","amt":"${currentBalanceAmount}"}],"cract":"304","desc":"AcctBal"}
]
`
copy(createJEsJson)


