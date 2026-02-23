const questions = [
    "Чи є комп’ютер у машині?",
    "Чи є комп’ютер у телевізорі?",
    "Чи є комп’ютер у пральній машині?",
    "Чи є комп’ютер у банкоматі?",
    "Чи є комп’ютер у механічному годиннику?",
    "Чи є комп’ютер у звичайному велосипеді?",
    "Чи є комп’ютер у смартфоні?",
    "Чи є комп’ютер у мікрохвильовці?",
    "Чи є комп’ютер у калькуляторі?",
    "Чи є комп’ютер у паперовій книзі?",
    "Чи є комп’ютер у світлофорі?",
    "Чи є комп’ютер у холодильнику?",
    "Чи є комп’ютер у ліфті?",
    "Чи є комп’ютер у ліхтарику?",
    "Чи є комп’ютер у сучасному літаку?"
];

const correctAnswers = [0,0,0,0,1,1,0,0,0,1,0,0,0,1,0];

const explanations = [
    "Сучасні автомобілі мають комп’ютери для керування двигуном, сенсорами та безпекою.",
    "Сучасні телевізори Smart мають вбудовані комп’ютери для інтернету та додатків.",
    "Пральна машина з електронним керуванням має мікрокомп’ютер для програм прання.",
    "Банкомати — це комп’ютери з фінансовим ПЗ.",
    "Механічний годинник не має комп’ютера, він працює на пружинах.",
    "Звичайний велосипед не має комп’ютера.",
    "Смартфони — це міні-комп’ютери з ОС та програмами.",
    "Мікрохвильовка має вбудований комп’ютер для програмування часу і потужності.",
    "Калькулятор — міні-комп’ютер для математичних обчислень.",
    "Паперова книга не містить комп’ютера.",
    "Світлофори сучасні керуються комп’ютером для синхронізації руху.",
    "Холодильники з електронним керуванням мають комп’ютери для підтримки температури.",
    "Ліфт керується програмованим контролером, це комп’ютер.",
    "Ліхтарик не має комп’ютера.",
    "Сучасні літаки мають сотні комп’ютерів для управління та навігації."
];

let current = 0;
let showingExplanation = false;

const questionEl = document.getElementById("question");
const nextBtn = document.getElementById("nextBtn");

const buttons = [
    document.getElementById("btn1"),
    document.getElementById("btn2"),
    document.getElementById("btn3")
];

questionEl.textContent = questions[current];

buttons.forEach((btn, index) => {
    btn.addEventListener("click", () => {
        if (!showingExplanation) showExplanation(index);
    });
});

nextBtn.addEventListener("click", nextQuestion);

function showExplanation(answer){
    showingExplanation = true;
    let correct = correctAnswers[current];
    let msg = (answer === correct ? "✅ Правильно! " : "❌ Не зовсім. ") + explanations[current];
    questionEl.textContent = msg;

    buttons.forEach(btn => btn.disabled = true);

    nextBtn.disabled = false;
}

function nextQuestion(){
    current++;
    showingExplanation = false;

    if(current < questions.length){
        questionEl.textContent = questions[current];
        buttons.forEach(btn => btn.disabled = false);
        nextBtn.disabled = true;
    } else {
        questionEl.textContent = "🎉 Молодці! Ви пройшли всі питання!";
        buttons.forEach(btn => btn.style.display = "none");
        nextBtn.style.display = "none";
    }
}