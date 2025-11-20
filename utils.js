export function random(num) {
    return Math.ceil(Math.random() * num);
}

export function generateLog(firstPerson, secondPerson, count) {
    const {name, damageHP, defaultHP} = firstPerson;
    const {name: Sname} = secondPerson;
    const logs = [
        `${name} вспомнил что-то важное, но неожиданно ${Sname}, не помня себя от испуга, ударил в предплечье врага. ${count},  ${damageHP}/${defaultHP}`,
        `${name} поперхнулся, и за это ${Sname} с испугу приложил прямой удар коленом в лоб врага. ${count},  ${damageHP}/${defaultHP}`,
        `${name} забылся, но в это время наглый ${Sname}, приняв волевое решение, неслышно подойдя сзади, ударил. ${count},  ${damageHP}/${defaultHP}`,
        `${name} пришел в себя, но неожиданно ${Sname} случайно нанес мощнейший удар. ${count},  ${damageHP}/${defaultHP}`,
        `${name} поперхнулся, но в это время ${Sname} нехотя раздробил кулаком \<вырезанно цензурой\> противника. ${count},  ${damageHP}/${defaultHP}`,
        `${name} удивился, а ${Sname} пошатнувшись влепил подлый удар. ${count},  ${damageHP}/${defaultHP}`,
        `${name} высморкался, но неожиданно ${Sname} провел дробящий удар. ${count},  ${damageHP}/${defaultHP}`,
        `${name} пошатнулся, и внезапно наглый ${Sname} беспричинно ударил в ногу противника. ${count},  ${damageHP}/${defaultHP}`,
        `${name} расстроился, как вдруг, неожиданно ${Sname} случайно влепил стопой в живот соперника. ${count},  ${damageHP}/${defaultHP}`,
        `${name} пытался что-то сказать, но вдруг, неожиданно ${Sname} со скуки, разбил бровь сопернику. ${count},  ${damageHP}/${defaultHP}`
    ];

    return logs[random(logs.length) - 1];
}

export function addLog(log, logs) {
    if (logs.children.length >= 6) logs.removeChild(logs.lastChild);
    const $p = document.createElement('p');
    $p.innerText = `${log}`;
    logs.insertBefore($p, logs.children[0]);
}

export function clickCounts(button, limit, text) {
    let count = 0;

    return function() {
        count++;
        if (count == limit) {
            console.log("Ліміт перевищено");
            button.disabled = true;
            button.innerText = `${text}\n0/${limit}`
            return;
        }
        const curent = limit - count;
        button.innerText = `${text}\n${curent}/${limit}`
        console.log(`Залишилось ${curent}/${limit} кліків`);
    }
}