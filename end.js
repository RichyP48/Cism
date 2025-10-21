const username =document.querySelector('#username')
const saveScoreBtn = document.querySelector('#saveScoreBtn')
const finalScore =document.querySelector('#finalScore')
const mostRecentScore = localStorage.getItem('mostRecentScore')
const totalQuestions = localStorage.getItem('totalQuestions') || 0
const domainStats = JSON.parse(localStorage.getItem('domainStats') || '{}')
const incorrectAnswers = JSON.parse(localStorage.getItem('incorrectAnswers') || '[]')

const highScores = JSON.parse(localStorage.getItem('highScores')) || []

const MAX_HIGH_SCORES=50

const percentage = totalQuestions > 0 ? Math.round((mostRecentScore / totalQuestions) * 100) : 0
finalScore.innerText = `${mostRecentScore}/${totalQuestions} (${percentage}%)`

// Display domain breakdown
const scoreBreakdown = document.querySelector('#scoreBreakdown')
if (Object.keys(domainStats).length > 0) {
    scoreBreakdown.innerHTML = `
        <h3>Score by Domain:</h3>
        ${Object.entries(domainStats).map(([domain, stats]) => {
            const domainPercentage = stats.total > 0 ? Math.round((stats.correct / stats.total) * 100) : 0
            return `
                <div class="domain-score">
                    <span class="domain-name">${domain.charAt(0).toUpperCase() + domain.slice(1)}:</span>
                    <span class="domain-result">${stats.correct}/${stats.total} (${domainPercentage}%)</span>
                </div>
            `
        }).join('')}
    `
}

// Show corrections button if there are incorrect answers
const showCorrectionsBtn = document.querySelector('#showCorrections')
if (incorrectAnswers.length > 0 && showCorrectionsBtn) {
    showCorrectionsBtn.style.display = 'block'
} else if (showCorrectionsBtn) {
    showCorrectionsBtn.style.display = 'none'
}

username.addEventListener('keyup',()=>{
    saveScoreBtn.disabled = !username.value
})

saveHighScore = e=> {
    e.preventDefault()

    const score = {
        score : mostRecentScore,
        name : username.value
    }

    highScores.push(score)

    highScores.sort((a,b)=>{
        return b.score-a.score
    })

    highScores.splice(50)

    localStorage.setItem('highScores',JSON.stringify(highScores));

    window.location.assign('index.html')
}

