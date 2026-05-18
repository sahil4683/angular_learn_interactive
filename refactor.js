const fs = require('fs');
let text = fs.readFileSync('index.html', 'utf8');

// Strip manual spans and unescape HTML inside t:`...`
text = text.replace(/t:`([\s\S]*?)`/g, (match, p1) => {
    let stripped = p1
        .replace(/<span class="[^"]*">/g, '')
        .replace(/<span class='[^']*'>/g, '')
        .replace(/<span class=[^>]*>/g, '')
        .replace(/<\/span>/g, '')
        .replace(/&lt;/g, '<')
        .replace(/&gt;/g, '>');
    return 't:`' + stripped + '`';
});

fs.writeFileSync('index.html', text);
console.log('Stripped spans successfully');
