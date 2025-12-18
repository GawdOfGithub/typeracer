const fs = require('fs');
const path = require('path');
const { globSync } = require('glob'); // FIXED: Destructured import for v10+
const strip = require('strip-comments');

// CONFIGURATION
const TARGET_DIR = './'; 
const IGNORE_DIRS = ['node_modules', '.git', 'build', 'dist', 'coverage'];
const FILE_EXTENSIONS = ['js', 'jsx', 'ts', 'tsx', 'css', 'scss'];

// Helper to check if file is in an ignored folder
const isIgnored = (filePath) => {
    return IGNORE_DIRS.some(dir => filePath.includes(path.sep + dir + path.sep));
};

console.log('🚀 Starting comment removal process...');

// Glob pattern
const pattern = `**/*.+(${FILE_EXTENSIONS.join('|')})`;

try {
    // FIXED: Using globSync instead of callback style
    const files = globSync(pattern, { 
        ignore: IGNORE_DIRS.map(d => `${d}/**`),
        windowsPathsNoEscape: true // Helps compatibility on Windows/Linux
    });

    let processedCount = 0;

    files.forEach(file => {
        // Double check ignore
        if (isIgnored(file)) return;

        const filePath = path.resolve(file);

        try {
            const content = fs.readFileSync(filePath, 'utf8');
            
            const options = {
                language: file.endsWith('css') || file.endsWith('scss') ? 'css' : 'javascript',
                preserveNewlines: false 
            };

            const cleanContent = strip(content, options);

            if (content !== cleanContent) {
                fs.writeFileSync(filePath, cleanContent, 'utf8');
                console.log(`✅ Cleaned: ${file}`);
                processedCount++;
            }
        } catch (error) {
            console.error(`❌ Failed to process ${file}:`, error.message);
        }
    });

    console.log('------------------------------------------------');
    console.log(`🎉 Process complete! Removed comments from ${processedCount} files.`);

} catch (err) {
    console.error('Error finding files:', err);
}