// Player Object
let player = {
    name: "Survivor",
    health: 100,
    currentWeapon: "pistol",
    inventory: {
        knife: {ammo: Infinity, damage: 10},
        pistol: {ammo: 5, damage: 20},
        shotgun: {ammo: 2, damage: 40},
    }
};

// Array of Zombie

let zombies = [
    {name: "walker", type: "slow", health:50},
    {name: "Runner", type: "fast", health:70},
    {name: "Brute", type: "strong", health:100}
];

// Select which zombie to fight (0, 1, 2)
let currentZombie = 1
let zombie = zombies[currentZombie];

console.log(`Player: ${player.name}`);
console.log(`Fighting zombie: ${zombie.name} (${zombie.type})`);
console.log("---------------------------------------");


function fight() {
    let weapon = player.inventory[player.currentWeapon];

    if (weapon.ammo > 0 || weapon.ammo === Infinity) {
        console.log(`Player attacks with ${player.currentWeapon}, damage: ${weapon.damage}`);
        zombie.health -= weapon.damage;

        if (weapon.ammo !== Infinity) {
            weapon.ammo--;
        }

        // check if zombie is still alive
        
        if (zombie.health > 0){
            console.log(`${zombie.name} is still alive. Health: ${zombie.health}`);
            console.log(`${zombie.name} attacks back! Damage: 15`);
            player.health -= 15;
        } else{
            console.log(`${zombie.name} has been defeated!`);
        }
    } else{
        console.log(`No ammo left in ${player.currentWeapon}. Falling back to kanife.`);
        player.currentWeapon = "knife";
        fight(); 
    }
}

fight();

// Final status

console.log("-----------------------------------")
console.log(`Final status of player:`);
console.log(`Health: ${player.health}`);
console.log(`Weapon ammo:`);
for (let w in player.inventory){
    console.log(`- ${w}: ${player.inventory[w].ammo}`);
}

console.log("-----------------------------------")
console.log(`Final status of zombie:`);
console.log(`${zombie.name} - Health: ${zombie.health}`);
