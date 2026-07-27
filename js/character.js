'use strict';
const hero = {
    name: 'Artem',
    class: 'warrior',
    level: 10,
    isAlive: true,

    stats: {
        hp: 100,
        mana: 50,
        strength: 20,
        agility: 15,
        intelligence: 10
    },

inventory: [
    'sword',
    'shield',
    'potion',
    'helmet'
],

abilities: {
    attack: function() {
     return `${hero.name} атакує!`; 
    },

    heal: () => {
            return `${hero.name} лікується!`;
        },

    levelUp: () => {
            return `${hero.name} підвищує свій рівень!`;
        }
},

location: {
    region: 'Крайнє Північ',
    city: 'Whitewind',
    coordinates: {
    x: 125,
    y: 70,
    z: -35
    }
}

};

console.log(hero);
console.log(hero.name);
console.log(hero.class);
console.log(hero.level);
console.log(hero.isAlive);

console.log(hero.stats);
console.log(hero.stats.strength);
console.log(hero.stats.intelligence*2);

console.log(hero.inventory);
console.log(hero.inventory[0]);
console.log(hero.inventory[hero.inventory.length - 1]);
console.log(hero.inventory.length);

const enemy = {
    name: 'Goblin',
    ['critical hit chance']: 0.15,
    ['attack-speed']: 2.5,
    ['damage-' + hero.class]: 50
};

// console.log(enemy.critical hit chance);
// console.log(enemy.attack-speed);
// console.log(enemy.damage-warrior);
console.log(enemy['critical hit chance']);
console.log(enemy['attack-speed']);
console.log(enemy['damage-' + hero.class]);

console.log(hero.abilities.attack());
console.log(hero.abilities.heal());
console.log(hero.abilities.levelUp());

console.log(hero.location.region);
console.log(hero.location.coordinates.z);

const villain = {
    name: 'Rock',
    class: 'mage',
    level: 20,
    isAlive: true,

    stats: {
        hp: 150,
        mana: 120,
        strength: 30,
        agility: 15,
        intelligence: 40
    },

inventory: [
    'staff',
    'ring'
],

abilities: {
    attack: function() {
     return `${villain.name} атакує!`; 
    },
    heal: () => {
            return `${villain.name} лікується!`;
        },

    levelUp: () => {
            return `${villain.name} підвищує свій рівень!`;
        }
},

location: {
    region: 'Темні землі',
    city: 'Mordor',
    coordinates: {
    x: 300,
    y: 500,
    z: -100
    }
}

};

console.log(hero.name);
console.log(villain.name);

if (hero.stats.hp > villain.stats.hp) {
    console.log(`${hero.name} має більше hp, ніж ${villain.name}.`);
} else if (hero.stats.hp < villain.stats.hp) {
    console.log(`${villain.name} має більше hp, ніж ${hero.name}.`);
} else {
    console.log(
        `${hero.name} і ${villain.name} мають однакову кількість hp.`
    );
}

console.log(
    `Учасники дуелі: ${hero.name} (${hero.inventory.join(', ')}) vs ${villain.name} (${villain.inventory.join(', ')}).`
);