const readline = require('readline');

// Enable raw mode to capture keypress events
readline.emitKeypressEvents(process.stdin);
process.stdin.setRawMode(true);

console.log('Press Ctrl+H to print statement. Press Ctrl+C to exit.');

process.stdin.on('keypress', (str, key) => {
    // Check for Ctrl+d
    if (key.ctrl && key.name === 'd') {
        console.log('Ctrl+d was pressed! Special statement printed.');
    }
    
    // Check for Ctrl+c to exit
    if (key.ctrl && key.name === 'c') {
        console.log('\nExiting...');
        process.exit();
    }
    
    // console.log(`Key pressed: ${JSON.stringify(key)}`);
});

console.log('Listening for keyboard signals...');