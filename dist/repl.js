export function cleanInput(input) {
    return input.trim().split(/\s+/).map(item => item.toLowerCase());
}
export async function startREPL(state) {
    state.readline.prompt();
    state.readline.on('line', async (line) => {
        const cleanLine = cleanInput(line);
        const command = cleanLine[0];
        const args = cleanLine.slice(1);
        if (command in state.commands) {
            try {
                await state.commands[command].callback(state, ...args);
            }
            catch (error) {
                console.error(error);
            }
        }
        else {
            console.log("Unknown command");
        }
        state.readline.prompt();
    });
}
