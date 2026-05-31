import Weapon from '../modules/Weapon';
import Arm from '../modules/Arm';
import Bow from '../modules/Bow';
import Sword from '../modules/Sword';
import Knife from '../modules/Knife';
import Staff from '../modules/Staff';
import LongBow from '../modules/LongBow';
import Axe from '../modules/Axe';
import StormStaff from '../modules/StormStaff';

describe('Weapon', () => {
  test('creates weapon correctly', () => {
    const weapon = new Weapon('Test', 10, 100, 2);

    expect(weapon.name).toBe('Test');
    expect(weapon.attack).toBe(10);
    expect(weapon.durability).toBe(100);
    expect(weapon.range).toBe(2);
  });

  test('takeDamage decreases durability', () => {
    const bow = new Bow();

    bow.takeDamage(50);

    expect(bow.durability).toBe(150);
  });

  test('durability cannot be below zero', () => {
    const sword = new Sword();

    sword.takeDamage(1000);

    expect(sword.durability).toBe(0);
  });

  test('getDamage returns full damage', () => {
    const sword = new Sword();

    expect(sword.getDamage()).toBe(25);
  });

  test('getDamage returns half damage', () => {
    const sword = new Sword();

    sword.takeDamage(400);

    expect(sword.getDamage()).toBe(12.5);
  });

  test('broken weapon returns zero damage', () => {
    const sword = new Sword();

    sword.takeDamage(1000);

    expect(sword.getDamage()).toBe(0);
  });

  test('isBroken works correctly', () => {
    const knife = new Knife();

    expect(knife.isBroken()).toBe(false);

    knife.takeDamage(1000);

    expect(knife.isBroken()).toBe(true);
  });

  test('Arm has infinite durability', () => {
    const arm = new Arm();

    arm.takeDamage(1000);

    expect(arm.durability).toBe(Infinity);
  });

  test('LongBow properties', () => {
    const weapon = new LongBow();

    expect(weapon.name).toBe('Длинный лук');
    expect(weapon.attack).toBe(15);
    expect(weapon.range).toBe(4);
  });

  test('Axe properties', () => {
    const weapon = new Axe();

    expect(weapon.name).toBe('Секира');
    expect(weapon.attack).toBe(27);
    expect(weapon.durability).toBe(800);
  });

  test('StormStaff properties', () => {
    const weapon = new StormStaff();

    expect(weapon.name).toBe('Посох Бури');
    expect(weapon.attack).toBe(10);
    expect(weapon.range).toBe(3);
  });

  test('Staff exists', () => {
    const weapon = new Staff();

    expect(weapon.attack).toBe(8);
  });
});
