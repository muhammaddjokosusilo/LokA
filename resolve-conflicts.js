const fs = require('fs');
const path = require('path');

function processFile(filePath) {
    let content = fs.readFileSync(filePath, 'utf8');
    // Regex to match the conflict markers and keep only the HEAD part.
    // It captures what's between <<<<<<< HEAD and =======
    const regex = /<<<<<<< HEAD\r?\n([\s\S]*?)=======\r?\n[\s\S]*?>>>>>>>[^\n]*(\r?\n|$)/g;
    
    if (regex.test(content)) {
        console.log(`Resolving: ${filePath}`);
        const newContent = content.replace(regex, '$1');
        fs.writeFileSync(filePath, newContent, 'utf8');
    }
}

function findAndProcess(dir) {
    const files = fs.readdirSync(dir);
    for (const file of files) {
        if (file === 'node_modules' || file === '.git' || file === '.expo' || file === 'assets') continue;
        
        const fullPath = path.join(dir, file);
        const stat = fs.statSync(fullPath);
        
        if (stat.isDirectory()) {
            findAndProcess(fullPath);
        } else {
            if (fullPath.endsWith('.png') || fullPath.endsWith('.jpg') || fullPath.endsWith('.ico')) continue;
            
            try {
                let content = fs.readFileSync(fullPath, 'utf8');
                if (content.includes('<<<<<<< HEAD')) {
                    processFile(fullPath);
                }
            } catch (e) {
                // ignore
            }
        }
    }
}

findAndProcess(__dirname);
console.log('Done');
