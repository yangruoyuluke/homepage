// ===========================
// Why Marsmind Interactive Solutions
// ===========================

function initWhyMarsmind() {
    const challengeCards = document.querySelectorAll('.challenge-card');
    const solutionCards = document.querySelectorAll('.solution-card');
    const solutionButtons = document.querySelectorAll('#solution-actions-container .btn-case-pill');
    
    if (challengeCards.length === 0) return;
    
    // Handle challenge card clicks
    challengeCards.forEach(card => {
        card.addEventListener('click', function() {
            const targetSolution = this.getAttribute('data-solution');
            
            // Remove active class from all cards
            challengeCards.forEach(c => c.classList.remove('active'));
            
            // Add active class to clicked card
            this.classList.add('active');
            
            // Hide all solution cards
            solutionCards.forEach(solution => {
                solution.classList.remove('active');
            });
            
            // Show corresponding solution with animation
            const targetSolutionCard = document.getElementById(`${targetSolution}-solution`);
            const targetButton = document.querySelector(`#solution-actions-container .btn-case-pill[data-solution="${targetSolution}"]`);
            
            // Immediately switch buttons without animation
            solutionButtons.forEach(button => {
                if (button === targetButton) {
                    button.style.display = 'inline-flex';
                    button.classList.add('active');
                } else {
                    button.style.display = 'none';
                    button.classList.remove('active');
                }
            });
            
            if (targetSolutionCard) {
                // Small delay for solution card transition only
                setTimeout(() => {
                    targetSolutionCard.classList.add('active');
                }, 100);
            }
        });
    });
    
    // Auto-cycle through challenges
    let currentIndex = 0;
    function autoCycle() {
        if (document.hidden) return;
        
        currentIndex = (currentIndex + 1) % challengeCards.length;
        challengeCards[currentIndex].click();
    }
    
    // Start auto-cycling every 8 seconds
    let cycleInterval = setInterval(autoCycle, 8000);
    
    // Pause cycling on hover
    const twoColumnLayout = document.querySelector('.two-column-layout');
    if (twoColumnLayout) {
        twoColumnLayout.addEventListener('mouseenter', () => {
            clearInterval(cycleInterval);
        });
        
        twoColumnLayout.addEventListener('mouseleave', () => {
            clearInterval(cycleInterval);
            cycleInterval = setInterval(autoCycle, 8000);
        });
    }
    
    // Pause when page is hidden
    document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
            clearInterval(cycleInterval);
        } else {
            clearInterval(cycleInterval);
            cycleInterval = setInterval(autoCycle, 8000);
        }
    });
}



// Export for use in main.js
if (typeof module !== 'undefined' && module.exports) {
    module.exports = initWhyMarsmind;
}