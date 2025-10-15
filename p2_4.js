const emblemClue1 = "Eagle";
const emblemClue2 = "Laurel";
const emblemClue3 = 7;
let partyLocation = ""
if(emblemClue1 === "Eagle"){
    partyLocation = "Forum";
}
else if(emblemClue1 === "Lion"){
    partyLocation = "Colosseum";
}
else{
    partyLocation = "Villa";
}
if(emblemClue2 === "Laurel" && partyLocation === "Forum"){
    partyLocation += " of Augustus";
}
else if(emblemClue2 === "Grapes" || partyLocation === "Villa"){
    partyLocation += " of Pompey";
}
switch(emblemClue3){
    case 7:
        partyLocation += " North";
        break;
    case 3:
        partyLocation += " South";
        break;
    case 9:
        partyLocation += " East";
        break;
    case 4:
        partyLocation += " West";
        break;
}
// == will try to convert variables to an equivalent type and compare values while === will compare values AND variable type.
// If the variable types are different and you use == this can have some uninteded consequences,
// while using === will ensure the data must also be the same type.