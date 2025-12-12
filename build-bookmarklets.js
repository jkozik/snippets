const fs = require('fs');
const path = require('path');
// Import terser library to use within Node
const terser = require('terser'); 

const SRC_DIR = path.join(__dirname, 'src');
const DIST_DIR = path.join(__dirname, 'dist');

// 1. Ensure the 'dist' directory exists
if (!fs.existsSync(DIST_DIR)) {
    fs.mkdirSync(DIST_DIR);
}

console.log('Starting bookmarklet build process...');

// 2. Read all files in the 'src' directory
fs.readdir(SRC_DIR, (err, files) => {
    if (err) {
        console.error('Error reading src directory:', err);
        return;
    }

    files.forEach(async (file) => {
        // Only process JavaScript files
        if (path.extname(file) === '.js') {
            const srcPath = path.join(SRC_DIR, file);
            const fileNameWithoutExt = path.parse(file).name;
            const minJsPath = path.join(DIST_DIR, `${fileNameWithoutExt}.min.js`);
            const urlTxtPath = path.join(DIST_DIR, `${fileNameWithoutExt}.url.txt`);

            // Read the source code
            const code = fs.readFileSync(srcPath, 'utf8');

            // 3. Minify using Terser programmatically
            try {
                const minified = await terser.minify(code, { compress: true, mangle: true });

                // 4. Write the minified JS file
                fs.writeFileSync(minJsPath, minified.code);

                // 5. Write the final bookmarklet URL file
                fs.writeFileSync(urlTxtPath, `javascript:${minified.code}`);
                
                console.log(`✅ Processed: ${file} -> ${fileNameWithoutExt}.url.txt`);

            } catch (minifyError) {
                console.error(`❌ Error minifying ${file}:`, minifyError.message);
            }
        }
    });
});
