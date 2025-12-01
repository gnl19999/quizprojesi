// Quiz Soruları Verisi
const quizQuestions = [
    {
        question: "tiny",
        type: "adj.",
        options: ["daimi, kalıcı", "ortalama, sıradan", "minik, ufacık", "sihirli, büyülü"],
        correctAnswer: "minik, ufacık"
    },
    {
        question: "permanent",
        type: "adj.",
        options: ["geçici", "daimi, kalıcı", "hızlı", "yavaş"],
        correctAnswer: "daimi, kalıcı"
    },
    // İstediğiniz kadar soru ekleyebilirsiniz.
];

// Genel Değişkenler
let currentQuestionIndex = 0;
let score = 0;
// HTML elementlerini seçme
const questionTextElement = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const progressElement = document.getElementById('progress');
const feedbackElement = document.getElementById('feedback-message');
function loadQuestion() {
    // Eğer tüm sorular bittiyse sonuçları göster
    if (currentQuestionIndex >= quizQuestions.length) {
        showResults();
        return;
    }

    const currentQ = quizQuestions[currentQuestionIndex];
    
    // Soru metnini ve ilerlemeyi güncelle
    questionTextElement.textContent = currentQ.question;
    progressElement.textContent = `${currentQuestionIndex + 1}/${quizQuestions.length}`;
    feedbackElement.textContent = ''; // Geri bildirim mesajını temizle

    optionsContainer.innerHTML = ''; // Önceki seçenekleri temizle

    // Seçenek butonlarını oluştur ve ekle
    currentQ.options.forEach(option => {
        const button = document.createElement('button');
        button.classList.add('option-btn');
        button.textContent = option;
        
        // Tıklama olayını ekle
        button.addEventListener('click', () => checkAnswer(button, option, currentQ.correctAnswer));
        
        optionsContainer.appendChild(button);
    });
}
function checkAnswer(clickedButton, selectedAnswer, correctAnswer) {
    // Diğer butonlara tekrar tıklamayı engelle
    Array.from(optionsContainer.children).forEach(button => {
        button.disabled = true;
    });

    if (selectedAnswer === correctAnswer) {
        // Doğru cevap
        clickedButton.classList.add('correct');
        feedbackElement.textContent = 'Doğru! 🎉';
        score++;
    } else {
        // Yanlış cevap
        clickedButton.classList.add('incorrect');
        feedbackElement.textContent = `Yanlış. Doğru cevap: ${correctAnswer}`;
        
        // Doğru cevabı işaretle
        Array.from(optionsContainer.children).forEach(button => {
            if (button.textContent === correctAnswer) {
                button.classList.add('correct');
            }
        });
    }

    // Gecikmeli olarak bir sonraki soruya geç
    setTimeout(() => {
        currentQuestionIndex++;
        loadQuestion();
    }, 1500); // 1.5 saniye sonra geç
}
function showResults() {
    questionTextElement.textContent = 'Quiz Tamamlandı!';
    optionsContainer.innerHTML = `
        <p>Toplam puanınız: ${score} / ${quizQuestions.length}</p>
        <button class="option-btn" onclick="location.reload()">Tekrar Başla</button>
    `;
    progressElement.textContent = 'Bitti';
    feedbackElement.textContent = '';
}
// Sayfa yüklendiğinde ilk soruyu yükle
loadQuestion();
