import Pokemon from "./pokemon.js";
import { random, generateLog, addLog, clickCounts } from "./utils.js"

const $btn = document.getElementById('btn-kick');
const $btnUC = document.getElementById('btn-ultimate-character');
const $btnUE = document.getElementById('btn-ultimate-enemy');
const $logs = document.getElementById('logs')

const KickCount = clickCounts($btn, 7, "Thunder Jolt");
const UltimateCountCharacter = clickCounts($btnUC, 2, "Ultimate");
const UltimateCountEnemy = clickCounts($btnUE, 2, "Ultimate");

const character = new Pokemon({
    name: 'Pikachu',
    defaultHP: 100,
    damageHP: 100,
    defaultEnergy: 10,
    energy: 0,
    btnU: $btnUC,
    selectors: 'character',
});

const enemy = new Pokemon({
    name: 'Charmander',
    defaultHP: 100,
    damageHP: 100,
    defaultEnergy: 10,
    energy: 0,
    btnU: $btnUE,
    selectors: 'enemy',
});

$btn.addEventListener('click', function() {
    KickCount();
    character.changeHP(random(20), $btn, function(count) {
        const log = generateLog(character, enemy, count)
        addLog(log, $logs);
    });
    character.changeEnergy(random(4));
    enemy.changeHP(random(20), $btn, function(count) {
        const log = generateLog(enemy, character, count)
        addLog(log, $logs);
    });
    enemy.changeEnergy(random(4));
});

$btnUC.addEventListener('click', function() {
    UltimateCountCharacter();
    enemy.changeHP(random(40) + 20, $btn, function(count) {
        const log = `${character.name} затосував СУПЕР атаку! ${count},  ${enemy.damageHP}/${enemy.defaultHP}`;
        addLog(log, $logs);
    });
    character.energy = 0;
    character.renderEnergy();
    $btnUC.disabled = true;
});

$btnUE.addEventListener('click', function() {
    UltimateCountEnemy()
    character.changeHP(random(40) + 20, $btn, function(count) {
        const log = `${enemy.name} затосував СУПЕР атаку! ${count},  ${character.damageHP}/${character.defaultHP}`;
        addLog(log, $logs);
    });
    enemy.energy = 0;
    enemy.renderEnergy();
    $btnUE.disabled = true;
});

function init() {
    console.log('Start Game!');
    character.renderHP();
    character.renderEnergy();
    enemy.renderHP();
    enemy.renderEnergy();
    $btnUC.disabled = true;
    $btnUE.disabled = true;
}

init();