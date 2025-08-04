//guess game

const max= prompt("enter the range to guess");

const random= Math.floor(Math.random()*max)+1;

let guess= prompt("gimme your best shot or just type quit");

while(true){
    if (guess=="quit")
    {
        console.log("you quit");
        break;
    }
    else if (Number(guess) === random)
    {
        console.log("nice one!");
        break;
    }
    else if (Number(guess) < random)
    {
        guess= prompt("Small number. Give it another shot");
    }
    else if (Number(guess) > random)
    {
        guess= prompt("Large number. Give it another shot");
    }
}