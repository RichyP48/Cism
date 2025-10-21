const incorrectAnswers = JSON.parse(localStorage.getItem('incorrectAnswers') || '[]')
const correctionsContainer = document.querySelector('#correctionsContainer')

console.log('Incorrect answers:', incorrectAnswers)

if (incorrectAnswers.length === 0) {
    correctionsContainer.innerHTML = '<p class="no-corrections">No corrections needed - Perfect score!</p>'
} else {
    loadCorrections()
}

function loadCorrections() {
    try {
        correctionsContainer.innerHTML = incorrectAnswers.map((item, index) => {
            console.log('Processing item:', item)
            
            if (!item.choices) {
                return createSimpleCorrection(item, index)
            }
            
            return createDetailedCorrection(item, index)
        }).join('')
    } catch (error) {
        console.error('Error loading corrections:', error)
        correctionsContainer.innerHTML = '<p class="no-corrections">Error loading corrections. Please try again.</p>'
    }
}

function createSimpleCorrection(item, index) {
    const div = document.createElement('div')
    div.className = 'correction-item'
    div.innerHTML = `
        <h3>Question ${index + 1}</h3>
        <p class="question-text">${item.question}</p>
        <div class="answer-comparison">
            <div class="your-answer">
                <strong>Your Answer:</strong> ${item.selectedChoice || 'Choice ' + item.selectedAnswer}
            </div>
            <div class="correct-answer">
                <strong>Correct Answer:</strong> ${item.correctChoice || 'Choice ' + item.correctAnswer}
            </div>
        </div>
        <div class="explanation">
            <strong>Explanation:</strong><br>
            The correct answer is "${item.correctChoice || 'Choice ' + item.correctAnswer}". Review the question material for detailed explanation.
        </div>
    `
    return div.outerHTML
}

function createDetailedCorrection(item, index) {
    const div = document.createElement('div')
    div.className = 'correction-item'
    
    const choicesHtml = `
        <div class="choices-display">
            <div class="choice ${item.selectedAnswer == 1 ? 'selected' : ''} ${item.correctAnswer == 1 ? 'correct' : ''}">
                <strong>A)</strong> ${item.choices.choice1 || 'Choice 1'}
            </div>
            <div class="choice ${item.selectedAnswer == 2 ? 'selected' : ''} ${item.correctAnswer == 2 ? 'correct' : ''}">
                <strong>B)</strong> ${item.choices.choice2 || 'Choice 2'}
            </div>
            <div class="choice ${item.selectedAnswer == 3 ? 'selected' : ''} ${item.correctAnswer == 3 ? 'correct' : ''}">
                <strong>C)</strong> ${item.choices.choice3 || 'Choice 3'}
            </div>
            <div class="choice ${item.selectedAnswer == 4 ? 'selected' : ''} ${item.correctAnswer == 4 ? 'correct' : ''}">
                <strong>D)</strong> ${item.choices.choice4 || 'Choice 4'}
            </div>
        </div>
    `
    
    div.innerHTML = `
        <h3>Question ${index + 1}</h3>
        <p class="question-text">${item.question}</p>
        ${choicesHtml}
        <div class="explanation">
            <strong>Explanation:</strong><br>
            The correct answer is "${item.choices['choice' + item.correctAnswer] || 'Choice ' + item.correctAnswer}". Review the question material for detailed explanation.
        </div>
    `
    
    return div.outerHTML
}