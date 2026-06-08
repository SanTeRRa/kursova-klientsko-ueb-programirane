class StrengthWidget {
    constructor(containerSelector, options = {}) {
        this.container = document.querySelector(containerSelector);
        if (!this.container) {
            console.error(`Контейнерът със селектор "${containerSelector}" не е намерен!`);
            return;
        }
        this.options = {
            bodyWeight: options.bodyWeight || 75,
            theme: options.theme || 'dark',
            ...options
        };
        this.logs = [];
        this.init();
    }

    init() {
        console.log("StrengthWidget е инициализиран успешно.");
        this.container.classList.add(`sw-theme-${this.options.theme}`);
        this.render();
    }

    addLog(exerciseName, sets, reps, weight, includesBodyWeight = false) {
        if (!exerciseName || sets <= 0 || reps <= 0 || weight < 0) {
            console.error("Моля, въведете валидни данни за упражнението.");
            alert("Моля, въведете валидни данни за упражнението.");
            return;
        }
        const totalWeight = includesBodyWeight ? (weight + this.options.bodyWeight) : weight;
        const volume = sets * reps * totalWeight;
        const oneRM = this.calculate1RM(totalWeight, reps);
        const logEntry = {
            id: Date.now(),
            exerciseName,
            sets,
            reps,
            weight,
            includesBodyWeight,
            totalWeight,
            volume,
            oneRM
        };
        this.logs.push(logEntry);
        console.log(`Добавено е ново упражнение: ${exerciseName}`);
        this.render();
    }

    calculate1RM(weight, reps) {
        if (reps === 1) return weight;
        return Math.round(weight * (1 + reps / 30));
    }
    
    removeLog(id) {
        this.logs = this.logs.filter(log => log.id !== id);
        this.render();
    }

    render() {
        let html = `
            <div class="sw-header">
                <h2>Тренировъчен Дневник</h2>
                <div class="sw-stats">
                    <p>Собствено тегло: <strong>${this.options.bodyWeight} кг</strong></p>
                    <p>Общ обем: <strong>${this.getTotalVolume()} кг</strong></p>
                </div>
            </div>
            <div class="sw-log-list">
        `;
        if (this.logs.length === 0) {
            html += `<p class="sw-empty-message">Няма добавени упражнения все още.</p>`;
        } else {
            html += `
                <table class="sw-table">
                    <thead>
                        <tr>
                            <th>Упражнение</th>
                            <th>Серии</th>
                            <th>Повторения</th>
                            <th>Тежест (кг)</th>
                            <th>Обем (кг)</th>
                            <th>1RM (кг)</th>
                            <th>Действие</th>
                        </tr>
                    </thead>
                    <tbody>
            `;
            this.logs.forEach(log => {
                html += `
                    <tr>
                        <td>${log.exerciseName} ${log.includesBodyWeight ? '(+СТ)' : ''}</td>
                        <td>${log.sets}</td>
                        <td>${log.reps}</td>
                        <td>${log.weight}</td>
                        <td>${log.volume}</td>
                        <td>${log.oneRM}</td>
                        <td><button class="sw-delete-btn" data-id="${log.id}">Изтрий</button></td>
                    </tr>
                `;
            });
            html += `
                    </tbody>
                </table>
            `;
        }
        html += `</div>`;
        this.container.innerHTML = html;
        this.attachEventListeners();
    }
    
    getTotalVolume() {
        return this.logs.reduce((total, log) => total + log.volume, 0);
    }

    attachEventListeners() {
        const deleteButtons = this.container.querySelectorAll('.sw-delete-btn');
        deleteButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = parseInt(e.target.getAttribute('data-id'), 10);
                this.removeLog(id);
            });
        });
    }
}
