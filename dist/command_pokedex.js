export async function commandPokedex(state) {
    console.log('Your Pokedex:');
    Object.keys(state.pokedex).forEach((key) => {
        console.log(` - ${key}`);
    });
}
