const fs = require('fs');

const css = fs.readFileSync('src/App.css', 'utf8');
const lines = css.split('\n');

let depth = 0;
let errors = [];

for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const opens = (line.match(/{/g) || []).length;
    const closes = (line.match(/}/g) || []).length;
    
    depth += opens;
    depth -= closes;
    
    if (depth < 0) {
        errors.push({ line: i + 1, content: line, reason: 'Negative depth (extra closing brace)' });
        depth = 0; // Reset depth to continue
    }
}

if (depth > 0) {
    errors.push({ reason: 'Unclosed blocks at end of file', finalDepth: depth });
}

console.log(JSON.stringify(errors, null, 2));
