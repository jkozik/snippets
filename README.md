# Credit Card Snippets

A collection of browser snippets for extracting data from credit card websites.

## Snippets

### CitiUniversalSnipet.js

Extracts Current Balance and Last Statement Balance from Citibank credit card dashboard.

**Usage:**
1. Log into Citibank (complete 2FA)
2. Navigate to your credit card dashboard
3. Run the snippet in one of these ways:
   - **Chrome DevTools Snippets**: F12 → Sources → Snippets → Paste & Run
   - **Console**: F12 → Console → Paste & Enter
   - **Bookmarklet**: See below

**Output:**
```json
{
  "currentBalance": "8213.75",
  "lastStatementBalance": "6389.73"
}
```

## Installation Methods

### Method 1: Chrome DevTools Snippets (Recommended)
1. Open Chrome DevTools (F12)
2. Go to **Sources** tab
3. Click **Snippets** in the left sidebar
4. Click **+ New snippet**
5. Name it "Citi Balance Extractor"
6. Paste the code from `CitiUniversalSnipet.js`
7. Right-click the snippet → **Run** (or Ctrl+Enter)

### Method 2: Browser Console
1. Open the target website
2. Press F12 → Console tab
3. Paste the snippet code
4. Press Enter

### Method 3: Bookmarklet (Coming Soon)
TBD - Create minified bookmarklet version

## Development Workflow

1. **Edit/Debug**: Make changes in Chrome DevTools Snippets for fast iteration
2. **Test**: Run immediately on the live page
3. **Save**: Copy working code back to `.js` file in this repo
4. **Commit**: `git commit -m "Update snippet"`

## Notes

- These snippets are for personal use only
- Always manually log in (never store credentials)
- Snippets run in browser context after authentication
- No automation - you control when they run

## Future Snippets

- Chase balance extractor
- Amex transaction exporter
- (Add more as needed)


## npm build process
- npm run build
- This command does two things:
Minifies the src file and saves it to a dist (distribution) folder.
Prepends the javascript: protocol and saves the final, ready-to-paste URL string into a text file (dist/balanceChecker.url.txt). 






