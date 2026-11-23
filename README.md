# Welcome to My Spaceship
***

## Task
The task is to create a function called my_spaceship() that simulates the movement of a spaceship on a 2D coordinate plane.
The spaceship starts at position (0, 0) and faces up by default.
The challenge is to interpret a sequence of commands and update the spaceship's position and direction accordingly.
The function must understand three commands:
R – Rotate the spaceship 90 degrees to the right (clockwise).
L – Rotate the spaceship 90 degrees to the left (counterclockwise).
A – Advance the spaceship one step forward in its current direction.
At the end of the simulation, the function returns the spaceship's final coordinates and direction.

## Description
I solved the problem using JavaScript by creating a function called my_spaceship(flightPath).
The solution uses three main variables:
x and y: Track the spaceship's position on the coordinate plane. Both start at 0.
directions: An array containing the four possible directions: up, right, down, and left.
directionIndex: Keeps track of the spaceship's current direction using its index in the array.
A for...of loop iterates through each command in the flight path.
Conditional statements (if...else if) determine what action to perform:
When the command is R, the direction index increases by one.
When the command is L, the direction index decreases by one using modular arithmetic.
When the command is A, the spaceship's coordinates are updated based on its current direction.
Finally, the function returns the final position and direction of the spaceship.

## Installation
No additional packages or external libraries are required.

## Usage
Call the my_spaceship() function and provide a string containing the flight commands.
Example:
console.log(my_spaceship("RAALAL"));
The function processes each command and returns the spaceship's final position and direction.
```
./my_project argument1 argument2
```

### The Core Team


<span><i>Made at <a href='https://qwasar.io'>Qwasar SV -- Software Engineering School</a></i></span>
<span><img alt='Qwasar SV -- Software Engineering School's Logo' src='https://storage.googleapis.com/qwasar-public/qwasar-logo_50x50.png' width='20px' /></span>
