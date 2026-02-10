// Game State
let gameState = {
    originalNumber: 0,
    reversedNumber: 0,
    subtractResult: 0,
    reversedSubtract: 0,
    finalResult: 0
};

// Utility Functions
function reverseNumber(num) {
    return parseInt(num.toString().split('').reverse().join(''));
}

function isValidNumber(num) {
    const str = num.toString();
    if (str.length !== 3) return false;
    
    const firstDigit = parseInt(str[0]);
    const lastDigit = parseInt(str[2]);
    
    return Math.abs(firstDigit - lastDigit) >= 2;
}

function hideAllSteps() {
    document.querySelectorAll('.step').forEach(step => {
        step.classList.remove('active');
    });
}

function showStep(stepNumber) {
    hideAllSteps();
    const step = document.getElementById(`step${stepNumber}`);
    if (step) {
        step.classList.add('active');
        // Scroll to top smoothly
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

// Step 1: Validate Initial Number
function validateStep1() {
    const input = document.getElementById('number1');
    const number = parseInt(input.value);
    
    if (isNaN(number)) {
        showError(input, 'Please enter a valid number');
        return;
    }
    
    if (!isValidNumber(number)) {
        showError(input, 'The first and last digits must differ by at least 2!');
        return;
    }
    
    // Store the number
    gameState.originalNumber = number;
    gameState.reversedNumber = reverseNumber(number);
    
    // Update Step 2 display
    document.getElementById('originalNum').textContent = gameState.originalNumber;
    document.getElementById('reversedNum').textContent = gameState.reversedNumber;
    
    // Move to Step 2
    showStep(2);
}

function showError(input, message) {
    // Create error message
    const existingError = input.parentElement.querySelector('.error-message');
    if (existingError) {
        existingError.remove();
    }
    
    const errorDiv = document.createElement('p');
    errorDiv.className = 'error-message';
    errorDiv.style.color = '#ff6b6b';
    errorDiv.style.textAlign = 'center';
    errorDiv.style.marginTop = '10px';
    errorDiv.style.animation = 'shake 0.5s ease-in-out';
    errorDiv.textContent = message;
    
    input.parentElement.appendChild(errorDiv);
    
    // Shake animation
    input.style.animation = 'shake 0.5s ease-in-out';
    setTimeout(() => {
        input.style.animation = '';
    }, 500);
    
    // Remove error after 3 seconds
    setTimeout(() => {
        if (errorDiv.parentElement) {
            errorDiv.remove();
        }
    }, 3000);
}

// Add shake animation to CSS dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        25% { transform: translateX(-10px); }
        75% { transform: translateX(10px); }
    }
`;
document.head.appendChild(style);

// Step 2 to Step 3
function goToStep3() {
    const larger = Math.max(gameState.originalNumber, gameState.reversedNumber);
    const smaller = Math.min(gameState.originalNumber, gameState.reversedNumber);
    
    gameState.subtractResult = larger - smaller;
    
    // Update Step 3 display
    document.getElementById('largerNum').textContent = larger;
    document.getElementById('smallerNum').textContent = smaller;
    
    // Animate the result appearance
    setTimeout(() => {
        document.getElementById('subResult').textContent = gameState.subtractResult;
    }, 500);
    
    showStep(3);
}

// Step 3 to Step 4
function goToStep4() {
    gameState.reversedSubtract = reverseNumber(gameState.subtractResult);
    
    // Update Step 4 display
    document.getElementById('subResultDisplay').textContent = gameState.subtractResult;
    document.getElementById('reversedSubResult').textContent = gameState.reversedSubtract;
    
    showStep(4);
}

// Step 4 to Step 5
function goToStep5() {
    gameState.finalResult = gameState.subtractResult + gameState.reversedSubtract;
    
    // Update Step 5 display
    document.getElementById('num1Display').textContent = gameState.subtractResult;
    document.getElementById('num2Display').textContent = gameState.reversedSubtract;
    
    // Animate the result appearance
    setTimeout(() => {
        document.getElementById('finalResult').textContent = gameState.finalResult;
    }, 500);
    
    showStep(5);
}

// Reveal the Prediction
function revealPrediction() {
    showStep(6);
    
    // Add extra sparkle effects
    createSparkles();
}

// Create sparkle effects
function createSparkles() {
    const crystalBall = document.querySelector('.crystal-ball');
    if (!crystalBall) return;
    
    for (let i = 0; i < 20; i++) {
        setTimeout(() => {
            const sparkle = document.createElement('div');
            sparkle.textContent = '✨';
            sparkle.style.position = 'absolute';
            sparkle.style.fontSize = '1.5rem';
            sparkle.style.left = Math.random() * 100 + '%';
            sparkle.style.top = Math.random() * 100 + '%';
            sparkle.style.animation = 'sparkleFloat 2s ease-out forwards';
            sparkle.style.pointerEvents = 'none';
            
            crystalBall.appendChild(sparkle);
            
            setTimeout(() => {
                sparkle.remove();
            }, 2000);
        }, i * 100);
    }
}

// Add sparkle animation
const sparkleStyle = document.createElement('style');
sparkleStyle.textContent = `
    @keyframes sparkleFloat {
        0% {
            opacity: 0;
            transform: translate(0, 0) scale(0);
        }
        50% {
            opacity: 1;
            transform: translate(${Math.random() * 100 - 50}px, ${Math.random() * 100 - 50}px) scale(1);
        }
        100% {
            opacity: 0;
            transform: translate(${Math.random() * 200 - 100}px, ${Math.random() * 200 - 100}px) scale(0);
        }
    }
`;
document.head.appendChild(sparkleStyle);

// Reset Game
function resetGame() {
    // Reset game state
    gameState = {
        originalNumber: 0,
        reversedNumber: 0,
        subtractResult: 0,
        reversedSubtract: 0,
        finalResult: 0
    };
    
    // Clear input
    document.getElementById('number1').value = '';
    
    // Clear all displays
    document.getElementById('originalNum').textContent = '';
    document.getElementById('reversedNum').textContent = '';
    document.getElementById('largerNum').textContent = '';
    document.getElementById('smallerNum').textContent = '';
    document.getElementById('subResult').textContent = '';
    document.getElementById('subResultDisplay').textContent = '';
    document.getElementById('reversedSubResult').textContent = '';
    document.getElementById('num1Display').textContent = '';
    document.getElementById('num2Display').textContent = '';
    document.getElementById('finalResult').textContent = '';
    
    // Go back to step 1
    showStep(1);
}

// Handle Enter key on input
document.addEventListener('DOMContentLoaded', () => {
    const input = document.getElementById('number1');
    if (input) {
        input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                validateStep1();
            }
        });
        
        // Only allow numbers
        input.addEventListener('input', (e) => {
            e.target.value = e.target.value.replace(/[^0-9]/g, '');
        });
    }
});

// Add some console magic for fun
console.log('%c✨ The Magic of 1089 ✨', 'font-size: 20px; color: #ffd700; font-weight: bold; text-shadow: 0 0 10px #ffd700;');
console.log('%cNo matter what 3-digit number you choose (where first and last digits differ by at least 2), you will always get 1089!', 'font-size: 14px; color: #b794f6;');
console.log('%cTry it yourself:', 'font-size: 12px; color: #00d4ff;');
console.log('%c1. Pick a number like 421', 'font-size: 12px; color: #f0e6ff;');
console.log('%c2. Reverse it: 124', 'font-size: 12px; color: #f0e6ff;');
console.log('%c3. Subtract: 421 - 124 = 297', 'font-size: 12px; color: #f0e6ff;');
console.log('%c4. Reverse the result: 792', 'font-size: 12px; color: #f0e6ff;');
console.log('%c5. Add them: 297 + 792 = 1089 ✨', 'font-size: 12px; color: #ffd700; font-weight: bold;');
