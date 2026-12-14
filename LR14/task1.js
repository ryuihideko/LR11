class Character {
  #hp;

  constructor(name, hp, attackPower) {
    this.name = name;
    this.#hp = hp;
    this.attackPower = attackPower;
  }

  get hp() {
    return this.#hp;
  }

  isAlive() {
    return this.#hp > 0;
  }

  takeDamage(amount) {
    this.#hp = Math.max(0, this.#hp - amount);
  }

  attack(target) {
    console.log(`${this.name} атакує ${target.name}!`);
    target.takeDamage(this.attackPower);
    console.log(`Здоров'я ${target.name}: ${target.hp} HP`);
  }

  showStatus() {
    console.log(`Персонаж: ${this.name}`);
    console.log(`Здоров'я: ${this.#hp} HP`);
  }
}

class Player extends Character {
  constructor(name, hp = 100, attackPower = 20, inventory = ["меч", "щит", "зілля здоров'я"]) {
    super(name, hp, attackPower);
    this.inventory = inventory;
  }

  showStatus() {
    console.log(`Гравець: ${this.name}`);
    console.log(`Здоров'я: ${this.hp} HP`);
    console.log(`Інвентар: ${this.inventory.join(", ")}`);
  }
}

class Monster extends Character {
  constructor(name, hp = 80, attackPower = 15) {
    super(name, hp, attackPower);
  }

  showStatus() {
    console.log(`Монстр: ${this.name}`);
    console.log(`Здоров'я: ${this.hp} HP`);
  }
}

const player = new Player("Герой", 100, 20, ["меч", "щит", "зілля здоров'я"]);
const monster = new Monster("Гоблін", 80, 15);

console.log('Гра - Битва з монстром');
console.log();
player.showStatus();
console.log();
monster.showStatus();
console.log();

let round = 1;

while (player.isAlive() && monster.isAlive()) {
  console.log(`=== Раунд ${round} ===`);
  player.attack(monster);

  if (monster.isAlive()) {
    console.log();
    monster.attack(player);
  }

  console.log();
  round++;
}

if (player.isAlive() && !monster.isAlive()) {
  console.log("Перемога!");
  console.log("Герой переміг монстра!");
} else if (monster.isAlive() && !player.isAlive()) {
  console.log("Поразка!");
  console.log("Монстр переміг героя!");
} else {
  console.log("Нічия! Обидва учасники вибули з бою.");
}