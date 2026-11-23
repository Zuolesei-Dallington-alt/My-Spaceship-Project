
function my_spaceship(flightPath) {
    let x = 0;
    let y = 0;

    let directions = ["up", "right", "down", "left"];
    let directionIndex = 0;

    for (let command of flightPath) {

        if (command === "R") {
            directionIndex = (directionIndex + 1) % 4;
        }

        else if (command === "L") {
            directionIndex = (directionIndex + 3) % 4;
        }

        else if (command === "A") {

            if (directionIndex === 0) {
                y--;
            }
            else if (directionIndex === 1) {
                x++;
            }
            else if (directionIndex === 2) {
                y++;
            }
            else if (directionIndex === 3) {
                x--;
            }
        }
    }

    return `{x: ${x}, y: ${y}, direction: '${directions[directionIndex]}'}`;
}
