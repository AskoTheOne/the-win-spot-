const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const TRANSLATIONS_PATH = path.join(__dirname, 'translations.ts');
const TO_FILL_PATH = path.join(__dirname, 'translations-to-fill.txt');

if (!fs.existsSync(TO_FILL_PATH)) {
    console.error(`Error: File not found at ${TO_FILL_PATH}`);
    process.exit(1);
}

console.log(`Reading translations-to-fill.txt from ${TO_FILL_PATH}...`);
const fillContent = fs.readFileSync(TO_FILL_PATH, 'utf8');
const lines = fillContent.split(/\r?\n/);

const translationsToSync = {}; // { key: { en: "", fr: "", ar: "" } }

let currentKey = null;

// Clean value helper (removes quotes and trims)
function cleanValue(val) {
    val = val.trim();
    if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
        return val.substring(1, val.length - 1);
    }
    return val;
}

for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    if (!line) continue;

    // Check for inline formats first: e.g., key: "EN" FR: "FR" AR: "AR"
    const inlineMatch = line.match(/^([a-zA-Z0-9_]+):\s*(["'`].*?["'`]|[^"'\s]+)\s+FR:\s*(["'`].*?["'`]|[^"'\s]+)\s+AR:\s*(["'`].*?["'`]|[^"'\s]+)/i);
    if (inlineMatch) {
        const key = inlineMatch[1];
        const en = cleanValue(inlineMatch[2]);
        const fr = cleanValue(inlineMatch[3]);
        const ar = cleanValue(inlineMatch[4]);
        translationsToSync[key] = { en, fr, ar };
        currentKey = null;
        continue;
    }

    // Check for standard line: key: "value"
    // We want to make sure it's a key and not FR: or AR: lines
    const isFRLine = line.match(/^(FR|fr):\s*(.*)$/);
    const isARLine = line.match(/^(AR|ar):\s*(.*)$/);

    if (isFRLine && currentKey) {
        translationsToSync[currentKey].fr = cleanValue(isFRLine[2]);
    } else if (isARLine && currentKey) {
        translationsToSync[currentKey].ar = cleanValue(isARLine[2]);
    } else {
        const keyMatch = line.match(/^([a-zA-Z0-9_]+):\s*(.*)$/);
        if (keyMatch) {
            const key = keyMatch[1];
            const value = cleanValue(keyMatch[2]);
            currentKey = key;
            translationsToSync[key] = {
                en: value,
                fr: "",
                ar: ""
            };
        }
    }
}

// Log keys with non-empty FR or AR translations
const keysToUpdate = [];
Object.keys(translationsToSync).forEach(key => {
    const trans = translationsToSync[key];
    if (trans.fr || trans.ar) {
        keysToUpdate.push({ key, fr: trans.fr, ar: trans.ar });
    }
});

if (keysToUpdate.length === 0) {
    console.log('No keys with non-empty French (FR) or Arabic (AR) translations were found in translations-to-fill.txt.');
    process.exit(0);
}

console.log(`Found ${keysToUpdate.length} keys to update:`);
keysToUpdate.forEach(item => {
    console.log(`- ${item.key}: FR="${item.fr}", AR="${item.ar}"`);
});

// Update translations.ts
let transContent = fs.readFileSync(TRANSLATIONS_PATH, 'utf8');

function updateTranslation(content, lang, key, newValue) {
    const langHeaderRegex = new RegExp(`\\b${lang}\\s*:\\s*\\{`);
    const matchHeader = content.match(langHeaderRegex);
    if (!matchHeader) {
        throw new Error(`Could not find language block for ${lang}`);
    }
    const startIdx = matchHeader.index;
    const langHeaderStr = matchHeader[0];
    
    let braceCount = 1;
    let endIdx = -1;
    const startSearchIdx = startIdx + langHeaderStr.length;
    for (let i = startSearchIdx; i < content.length; i++) {
        if (content[i] === '{') braceCount++;
        if (content[i] === '}') {
            braceCount--;
            if (braceCount === 0) {
                endIdx = i;
                break;
            }
        }
    }
    
    if (endIdx === -1) {
        throw new Error(`Could not find closing brace for ${lang} block`);
    }
    
    const blockContent = content.substring(startIdx, endIdx);
    const keyRegex = new RegExp(`(['"]?${key}['"]?\\s*:\\s*)(["'\`])([\\s\\S]*?)\\2(\\s*,?)`);
    const match = blockContent.match(keyRegex);
    
    const escapedValue = newValue.replace(/"/g, '\\"').replace(/\n/g, '\\n');
    
    if (match) {
        const originalEntry = match[0];
        const newEntry = `${match[1]}"${escapedValue}"${match[4]}`;
        const updatedBlockContent = blockContent.replace(originalEntry, newEntry);
        return content.substring(0, startIdx) + updatedBlockContent + content.substring(endIdx);
    } else {
        const insertionPoint = startIdx + langHeaderStr.length;
        const newEntry = `\n        ${key}: "${escapedValue}",`;
        return content.substring(0, insertionPoint) + newEntry + content.substring(insertionPoint);
    }
}

keysToUpdate.forEach(item => {
    if (item.fr) {
        transContent = updateTranslation(transContent, 'fr', item.key, item.fr);
    }
    if (item.ar) {
        transContent = updateTranslation(transContent, 'ar', item.key, item.ar);
    }
});

fs.writeFileSync(TRANSLATIONS_PATH, transContent, 'utf8');
console.log('Successfully updated translations.ts.');

// Run cleanup to format nicely
console.log('Running cleanup script to format translations.ts...');
try {
    const cleanupScript = path.join(__dirname, 'cleanup_translations.js');
    if (fs.existsSync(cleanupScript)) {
        execSync('node src/lib/cleanup_translations.js', { cwd: path.resolve(__dirname, '../../') });
        console.log('Cleanup completed successfully.');
    } else {
        // Fallback: If cleanup_translations.js doesn't exist, we can use the main project cleanup command
        console.log('Cleanup script not found, skipping cleanup execution.');
    }
} catch (e) {
    console.error('Cleanup execution failed:', e.message);
}
