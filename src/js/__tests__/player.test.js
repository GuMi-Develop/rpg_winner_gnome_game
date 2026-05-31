import Player from '../modules/Player';
import Warrior from '../modules/Warrior';
import Archer from '../modules/Archer';
import Mage from '../modules/Mage';
import Dwarf from '../modules/Dwarf';
import Crossbowman from '../modules/Crossbowman';
import Demiurge from '../modules/Demiurge';
import Knife from '../modules/Knife';

describe('Player', () => {
  test('player creates correctly', () => {
    const player = new Player(10, 'Batman');

    expect(player.position).toBe(10);
    expect(player.name).toBe('Batman');
    expect(player.life).toBe(100);
  });

  test('moveRight works', () => {
    const warrior = new Warrior(0, 'Test');

    warrior.moveRight(1);

    expect(warrior.position).toBe(1);
  });

  test('moveLeft works', () => {
    const warrior = new Warrior(5, 'Test');

    warrior.moveLeft(1);

    expect(warrior.position).toBe(4);
  });

  test('move works positive', () => {
    const player = new Player(0, 'Test');

    player.move(1);

    expect(player.position).toBe(1);
  });

  test('move works negative', () => {
    const player = new Player(5, 'Test');

    player.move(-1);

    expect(player.position).toBe(4);
  });

  test('takeDamage works', () => {
    const archer = new Archer(0, 'Test');

    archer.takeDamage(20);

    expect(archer.life).toBe(60);
  });

  test('life cannot be below zero', () => {
    const player = new Player(0, 'Test');

    player.takeDamage(1000);

    expect(player.life).toBe(0);
  });

  test('isDead works', () => {
    const archer = new Archer(0, 'Test');

    archer.takeDamage(100);

    expect(archer.isDead()).toBe(true);
  });

  test('getDamage returns zero if far away', () => {
    const player = new Player(0, 'Test');

    expect(player.getDamage(5)).toBe(0);
  });

  test('warrior properties', () => {
    const warrior = new Warrior(0, 'Warrior');

    expect(warrior.life).toBe(120);
    expect(warrior.speed).toBe(2);
  });

  test('archer properties', () => {
    const archer = new Archer(0, 'Archer');

    expect(archer.life).toBe(80);
    expect(archer.agility).toBe(10);
  });

  test('mage properties', () => {
    const mage = new Mage(0, 'Mage');

    expect(mage.magic).toBe(100);
  });

  test('dwarf properties', () => {
    const dwarf = new Dwarf(0, 'Dwarf');

    expect(dwarf.life).toBe(130);
    expect(dwarf.attack).toBe(15);
  });

  test('crossbowman properties', () => {
    const player = new Crossbowman(0, 'Crossbowman');

    expect(player.agility).toBe(20);
  });

  test('demiurge properties', () => {
    const player = new Demiurge(0, 'Demiurge');

    expect(player.magic).toBe(120);
  });

  test('checkWeapon changes broken weapon', () => {
    const player = new Warrior(0, 'Test');

    player.weapon.takeDamage(1000);

    player.checkWeapon();

    expect(player.weapon).toBeInstanceOf(Knife);
  });

  test('chooseEnemy works', () => {
    const p1 = new Warrior(0, 'A');
    const p2 = new Warrior(1, 'B');
    const p3 = new Warrior(2, 'C');

    p2.life = 10;
    p3.life = 50;

    expect(p1.chooseEnemy([p1, p2, p3])).toBe(p2);
  });

  test('moveToEnemy works', () => {
    const p1 = new Warrior(0, 'A');
    const p2 = new Warrior(5, 'B');

    p1.moveToEnemy(p2);

    expect(p1.position).toBe(2);
  });

  test('tryAttack damages enemy', () => {
    const warrior = new Warrior(0, 'Warrior');
    const archer = new Archer(1, 'Archer');

    archer.isAttackBlocked = jest.fn(() => false);
    archer.dodged = jest.fn(() => false);

    warrior.tryAttack(archer);

    expect(archer.life).toBeLessThan(80);
  });

  test('takeAttack with block damages weapon', () => {
    const player = new Warrior(0, 'Test');

    player.isAttackBlocked = jest.fn(() => true);

    const { durability } = player.weapon;

    player.takeAttack(20);

    expect(player.weapon.durability).toBeLessThan(durability);
  });

  test('takeAttack with dodge avoids damage', () => {
    const player = new Warrior(0, 'Test');

    player.isAttackBlocked = jest.fn(() => false);
    player.dodged = jest.fn(() => true);

    player.takeAttack(20);

    expect(player.life).toBe(120);
  });

  test('turn works', () => {
    const p1 = new Warrior(0, 'A');
    const p2 = new Archer(1, 'B');

    p2.isAttackBlocked = jest.fn(() => false);
    p2.dodged = jest.fn(() => false);

    p1.turn([p1, p2]);

    expect(p2.life).toBeLessThan(80);
  });
});
