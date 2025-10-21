const question=document.querySelector('#question');
const choices = Array.from(document.querySelectorAll('.choice-text'));
const progressText = document.getElementById('progressText');
const scoreText = document.querySelector('#score');
const progressBarFull = document.querySelector('#progressBarFull');
const timerText = document.querySelector('#timer');

let currentQuestion ={}
let acceptingAnswers =true
let score = 0
let questionCounter = 0
let availableQuestions = []
let timeLeft = 0
let timerInterval = null
let allQuestions = []
let incorrectAnswers = []
let domainStats = {}




const SCORE_POINTS=1
let MAX_QUESTIONS=75

loadScript = (src, domain) => {
    return new Promise((resolve, reject) => {
        const script = document.createElement('script')
        script.src = src
        script.onload = () => {
            if (window.questions) {
                // Add domain info to each question
                const questionsWithDomain = window.questions.map(q => ({ ...q, domain }))
                allQuestions = allQuestions.concat(questionsWithDomain)
                window.questions = null
            }
            resolve()
        }
        script.onerror = reject
        document.head.appendChild(script)
    })
}

loadDomainQuestions = async () => {
    const selectedDomains = JSON.parse(localStorage.getItem('selectedDomains') || '["governance","risk","development"]')
    allQuestions = []
    
    const domainScripts = {
        governance: ['./Governance/D1.js'],
        risk: ['./Risk/D2.js'],
        development: ['./Development/D3.js'],
        incident: ['./Incident/D4_part1.js'],
        response: ['./Response/D5_part1.js']
    }
    
    for (const domain of selectedDomains) {
        const scriptsToLoad = domainScripts[domain] || []
        for (const scriptPath of scriptsToLoad) {
            await loadScript(scriptPath, domain)
        }
    }
}

startGame = async () => {
    await loadDomainQuestions()
    
    MAX_QUESTIONS = parseInt(localStorage.getItem('questionCount') || '75')
    questionCounter=0
    score = 0
    availableQuestions = [...allQuestions]
    
    if (availableQuestions.length === 0) {
        alert('No questions available for selected domains.')
        return window.location.assign('index.html')
    }
    
    const selectedDuration = localStorage.getItem('quizDuration') || '90'
    if (selectedDuration === '0') {
        timeLeft = 0
        timerText.innerText = '∞'
    } else {
        timeLeft = parseInt(selectedDuration) * 60
        startTimer()
    }
    
    getNewQuestion()
}
getNewQuestion = ()=>{
    if(availableQuestions.length === 0 || questionCounter >= MAX_QUESTIONS || (timeLeft <= 0 && timeLeft !== 0)){
        clearInterval(timerInterval)
        localStorage.setItem('mostRecentScore',score)
        localStorage.setItem('incorrectAnswers', JSON.stringify(incorrectAnswers))
        localStorage.setItem('domainStats', JSON.stringify(domainStats))
        localStorage.setItem('totalQuestions', questionCounter - 1)
        
        return window.location.assign('end.html')
    }

    questionCounter++
    progressText.innerText=`Question ${questionCounter} of ${MAX_QUESTIONS}`
    progressBarFull.style.width = `${(questionCounter/MAX_QUESTIONS) * 100}%`

    const questionsIndex =Math.floor(Math.random() * availableQuestions.length)
    currentQuestion =availableQuestions[questionsIndex]
    question.innerText =currentQuestion.question

    choices.forEach(choice =>{
        const number = choice.dataset['number']
        choice.innerText=currentQuestion['choice'+number]
    })
    availableQuestions.splice(questionsIndex,1)
    acceptingAnswers=true

}
choices.forEach(choice =>{
    choice.addEventListener('click', e =>{
        if(!acceptingAnswers) return

        acceptingAnswers=false
        const selectedChoice =e.target
        const selectedAnswer = selectedChoice.dataset['number']

        let classToApply = selectedAnswer==currentQuestion.answer? 'correct':'incorrect'

        // Track domain stats
        const domain = currentQuestion.domain || 'Unknown'
        if (!domainStats[domain]) {
            domainStats[domain] = { correct: 0, total: 0 }
        }
        domainStats[domain].total++
        
        if(classToApply === 'correct'){
            incrementScore(SCORE_POINTS)
            domainStats[domain].correct++
        } else {
            // Find the full question data from allQuestions
            const fullQuestion = allQuestions.find(q => q.question === currentQuestion.question)
            
            incorrectAnswers.push({
                question: currentQuestion.question,
                selectedAnswer: selectedAnswer,
                correctAnswer: currentQuestion.answer,
                selectedChoice: fullQuestion ? fullQuestion['choice' + selectedAnswer] : `Choice ${selectedAnswer}`,
                correctChoice: fullQuestion ? fullQuestion['choice' + currentQuestion.answer] : `Choice ${currentQuestion.answer}`,
                choices: fullQuestion ? {
                    choice1: fullQuestion.choice1,
                    choice2: fullQuestion.choice2,
                    choice3: fullQuestion.choice3,
                    choice4: fullQuestion.choice4
                } : null,
                domain: domain
            })
        }
        selectedChoice.parentElement.classList.add(classToApply)
        
        setTimeout(() =>{
            selectedChoice.parentElement.classList.remove(classToApply)
            getNewQuestion()
        }, 1000)
    })
})

startTimer = () => {
    if (timeLeft === 0) return // No timer for unlimited time
    
    timerInterval = setInterval(() => {
        timeLeft--
        updateTimerDisplay()
        
        if (timeLeft <= 0) {
            endQuiz()
        }
    }, 1000)
}

updateTimerDisplay = () => {
    const minutes = Math.floor(timeLeft / 60)
    const seconds = timeLeft % 60
    timerText.innerText = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`
    
    // Change color when time is running low (last 5 minutes)
    if (timeLeft <= 300) {
        timerText.style.color = '#ff4757'
    }
}

endQuiz = () => {
    clearInterval(timerInterval)
    localStorage.setItem('mostRecentScore', score)
    localStorage.setItem('incorrectAnswers', JSON.stringify(incorrectAnswers))
    localStorage.setItem('domainStats', JSON.stringify(domainStats))
    localStorage.setItem('totalQuestions', questionCounter)
    window.location.assign('end.html')
}

incrementScore =num =>{
    score +=num
    scoreText.innerText =score
}

startGame()