class Selectors {
    constructor(name) {
        this.elHP = document.getElementById(`health-${name}`);
        this.elProgressbar = document.getElementById(`progressbar-${name}`);
        this.elEnergy = document.getElementById(`energy-${name}`);
    }
}

class Pokemon extends Selectors {
    constructor({name, defaultHP, damageHP, defaultEnergy, energy, btnU, selectors}) {
        super(selectors);
        this.name = name;
        this.defaultHP = defaultHP;
        this.damageHP = damageHP;
        this.defaultEnergy = defaultEnergy;
        this.energy = energy;
        this.btnU = btnU;

        this.renderHP();
        this.renderEnergy();
    }

    renderHP = () => {
        this.renderHPLife();
        this.renderProgressbarHP();
    }

    renderHPLife = () => {
        const {elHP, damageHP, defaultHP } = this
        elHP.innerText = damageHP + ' / ' + defaultHP;
    }

    renderProgressbarHP = () => {
        const {elProgressbar, damageHP} = this
        elProgressbar.style.width = damageHP + '%';
        if (damageHP > 65) {
            elProgressbar.style.background = 'light-green';
        } else if (damageHP > 35) {
            elProgressbar.style.background = 'yellow';
        } else {
            elProgressbar.style.background = 'red';
        }
    }

    renderEnergy = () => {
        const {elEnergy, energy, defaultEnergy} = this
        elEnergy.innerText = energy + ' / ' + defaultEnergy;
    }

    changeHP = (count, btn, cb) => {
        if (this.damageHP <= count) {
            this.damageHP = 0;
            alert('Бедный ' + this.name + ' проиграйл бой!');
            btn.disabled = true;
            this.btnU.disabled = true;
        } else {
            this.damageHP -= count;
        }
        this.renderHP();
        cb && cb(count);
    }

    changeEnergy = (count) => {
        const { defaultEnergy, btnU } = this;
        if (this.energy < defaultEnergy) {
            this.energy += count;
            if (this.energy >= defaultEnergy) {
                this.energy = defaultEnergy;
                btnU.disabled = false;
            }
        }
        this.renderEnergy();
    }
}

export default Pokemon;