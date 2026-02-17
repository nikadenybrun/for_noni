document.addEventListener("DOMContentLoaded", function () {

    // Задание 1: Счётчик кликов с ограничением
    // Создайте страницу с кнопкой и реализуйте функционал:
    // При каждом нажатии на кнопку увеличивается счётчик кликов.
    // Когда счётчик достигает 15, кнопка становится неактивной.
    // Добавьте текст, который уведомляет пользователя, что он достиг максимального количества кликов.
    //     Подсказка: Используйте button.disabled и условие if

    let countp = 0;
    let button = document.querySelector(".countclick");
    let pcount = document.querySelector(".pcount");

    button.addEventListener("click", function () {
        countp++;
        pcount.textContent = countp;
        if (countp > 15) {
            button.disabled = true;
            pcount.textContent = "кнопка неактивна";
        }
    });

    //     Задание 2: Таймер с обратным отсчётом
    // Реализуйте таймер, который отсчитывает от 10 до 0:
    // После окончания отсчёта выведите сообщение: "Время вышло!".
    // Добавьте кнопку, чтобы сбросить таймер и начать отсчёт заново.
    // Подсказка: Используйте setInterval и clearInterval

    let some_time
    function startTimer() {
        let x = 10;
        let timer = document.querySelector(".timer");

        some_time = setInterval(function () {

            if (x > 0) {
                timer.textContent = x;
            } else {
                timer.textContent = "Время вышло!";

            }
            x--;
        }, 1000);
    }
    startTimer()
    let button_restart = document.querySelector(".timer_restart");

    button_restart.addEventListener("click", function () {
        clearInterval(some_time)
        startTimer()
    });

    //     Задание 3: Таймер + кнопка
    // Создайте таймер, который запускается при нажатии на кнопку "Старт".
    // Таймер должен показывать количество секунд с момента запуска.
    // Добавьте кнопку "Стоп", чтобы остановить таймер.
    // Добавьте кнопку "Сброс", чтобы обнулить таймер.
    // Подсказка: Используйте комбинацию setInterval и глобальной переменной для отслеживания состояния таймера.

    let some_time1;
    let work_state = true;
    let x1 = 0;

    function startTimer1() {
        let timer1 = document.querySelector(".timer1");


        if (some_time1) {
            clearInterval(some_time1);
        }

        work_state = true;

        some_time1 = setInterval(function () {
            if (work_state === true) {
                x1++;
                timer1.textContent = x1;
            } else {
                timer1.textContent = "stop";
            }
        }, 1000);
    }

    let button_start = document.querySelector(".timer_start");
    let button_stop = document.querySelector(".timer_stop");
    let button_restart1 = document.querySelector(".timer_restart1");

    button_start.addEventListener("click", function () {
        startTimer1();
    });

    button_stop.addEventListener("click", function () {
        clearInterval(some_time1);
        work_state = false;
        some_time1 = null;
    });

    button_restart1.addEventListener("click", function () {
        clearInterval(some_time1);
        some_time1 = null;
        x1 = 0;
        work_state = true;


        let timer1 = document.querySelector(".timer1");
        timer1.textContent = x1;
        startTimer1();
    });

});