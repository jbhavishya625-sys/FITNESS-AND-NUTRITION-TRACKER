// Global Application State
let appState = {
    user: null,
    workouts: [],
    meals: [],
    dailyStats: {
        calories: 0,
        protein: 0,
        carbs: 0,
        fat: 0,
        caloriesBurned: 0
    },
    charts: {},
    theme: 'light', // Default to light theme
    achievements: [],
    currentQuoteIndex: 0
};

// Sample Data
const SAMPLE_EXERCISES = [
    {
        name: "Running",
        category: "Cardio",
        calories_per_minute: 10,
        intensity_levels: { low: 8, moderate: 10, high: 12 }
    },
    {
        name: "Weight Training",
        category: "Strength",
        calories_per_minute: 6,
        intensity_levels: { low: 4, moderate: 6, high: 8 }
    },
    {
        name: "Cycling",
        category: "Cardio",
        calories_per_minute: 8,
        intensity_levels: { low: 6, moderate: 8, high: 10 }
    },
    {
        name: "Yoga",
        category: "Flexibility",
        calories_per_minute: 3,
        intensity_levels: { low: 2, moderate: 3, high: 4 }
    },
    {
        name: "Swimming",
        category: "Cardio",
        calories_per_minute: 11,
        intensity_levels: { low: 9, moderate: 11, high: 13 }
    }
];

const SAMPLE_FOODS = [
    {
        name: "Chicken Breast",
        category: "Protein",
        calories_per_100g: 165,
        protein: 31,
        carbs: 0,
        fat: 3.6
    },
    {
        name: "Brown Rice",
        category: "Carbs",
        calories_per_100g: 111,
        protein: 2.6,
        carbs: 23,
        fat: 0.9
    },
    {
        name: "Broccoli",
        category: "Vegetables",
        calories_per_100g: 34,
        protein: 2.8,
        carbs: 7,
        fat: 0.4
    },
    {
        name: "Salmon",
        category: "Protein",
        calories_per_100g: 208,
        protein: 20,
        carbs: 0,
        fat: 13
    },
    {
        name: "Quinoa",
        category: "Carbs",
        calories_per_100g: 120,
        protein: 4.4,
        carbs: 22,
        fat: 1.9
    },
    {
        name: "Greek Yogurt",
        category: "Dairy",
        calories_per_100g: 59,
        protein: 10,
        carbs: 3.6,
        fat: 0.4
    }
];

const FITNESS_GOALS = {
    weight_loss: {
        name: "Weight Loss",
        calorie_deficit: 500,
        macro_split: { protein: 30, carbs: 40, fat: 30 }
    },
    muscle_gain: {
        name: "Muscle Gain",
        calorie_surplus: 300,
        macro_split: { protein: 35, carbs: 45, fat: 20 }
    },
    maintenance: {
        name: "Maintenance",
        calorie_adjustment: 0,
        macro_split: { protein: 25, carbs: 50, fat: 25 }
    }
};

const ACTIVITY_LEVELS = {
    sedentary: { multiplier: 1.2, description: "Little or no exercise" },
    lightly_active: { multiplier: 1.375, description: "Light exercise 1-3 days/week" },
    moderately_active: { multiplier: 1.55, description: "Moderate exercise 3-5 days/week" },
    very_active: { multiplier: 1.725, description: "Hard exercise 6-7 days/week" }
};

const MOTIVATIONAL_QUOTES = [
    "Your body can do it. It's your mind you need to convince.",
    "The groundwork for all happiness is good health.",
    "Take care of your body. It's the only place you have to live.", 
    "Fitness is not about being better than someone else. It's about being better than you used to be.",
    "A healthy outside starts from the inside.",
    "Success starts with self-discipline.",
    "Push yourself because no one else is going to do it for you.",
    "Great things never come from comfort zones.",
    "Don't stop when you're tired. Stop when you're done.",
    "Wake up with determination. Go to bed with satisfaction."
];

const ACHIEVEMENTS = [
    {
        id: 'first_workout',
        name: 'First Step',
        description: 'Complete your first workout',
        icon: '🎯',
        condition: () => appState.workouts.length >= 1
    },
    {
        id: 'streak_master',
        name: 'Streak Master', 
        description: '7 days workout streak',
        icon: '🔥',
        condition: () => getWorkoutStreak() >= 7
    },
    {
        id: 'nutrition_ninja',
        name: 'Nutrition Ninja',
        description: 'Log meals for 5 consecutive days',
        icon: '🥗', 
        condition: () => getMealStreak() >= 5
    },
    {
        id: 'goal_crusher',
        name: 'Goal Crusher',
        description: 'Reach your weekly calorie goal', 
        icon: '💪',
        condition: () => checkWeeklyCalorieGoal()
    },
    {
        id: 'consistency_king',
        name: 'Consistency King',
        description: 'Work out 15 times',
        icon: '👑',
        condition: () => appState.workouts.length >= 15
    }
];

const RECOMMENDATIONS = {
    workout_suggestions: {
        weight_loss: [
            "Try 30 minutes of cardio today to boost calorie burn",
            "Add some strength training to maintain muscle mass",
            "High-intensity interval training is great for fat loss"
        ],
        muscle_gain: [
            "Focus on compound movements like squats and deadlifts",
            "Aim for 3-4 strength training sessions this week",
            "Don't forget rest days for muscle recovery"
        ],
        maintenance: [
            "Mix cardio and strength training for balanced fitness",
            "Try a new activity to keep things interesting",
            "Consistency is key - aim for regular movement"
        ]
    },
    nutrition_tips: {
        weight_loss: [
            "Focus on high-protein foods to stay satiated",
            "Include plenty of vegetables for nutrients and fiber",
            "Consider smaller, more frequent meals"
        ],
        muscle_gain: [
            "Eat protein within 2 hours after your workout",
            "Don't skip carbs - they fuel your workouts",
            "Aim for a slight calorie surplus consistently"
        ],
        maintenance: [
            "Balance your macronutrients throughout the day",
            "Stay hydrated with 8-10 glasses of water daily",
            "Listen to your body's hunger and fullness cues"
        ]
    }
};

// Theme Management
function toggleTheme() {
    // Add transition class to prevent jarring changes
    document.body.classList.add('theme-changing');
    
    const currentTheme = appState.theme;
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    appState.theme = newTheme;
    
    // Update body theme attribute
    document.body.setAttribute('data-theme', newTheme);
    
    // Update theme toggle button icon
    const themeIcon = document.querySelector('.theme-icon');
    if (themeIcon) {
        if (newTheme === 'dark') {
            themeIcon.textContent = '🌙';
            themeIcon.title = 'Switch to Light Theme';
        } else {
            themeIcon.textContent = '☀️';
            themeIcon.title = 'Switch to Dark Theme';
        }
        
        // Add rotation animation
        themeIcon.style.transform = 'rotate(360deg) scale(1.2)';
        setTimeout(() => {
            themeIcon.style.transform = '';
        }, 300);
    }
    
    // Update button title
    const toggleBtn = document.getElementById('theme-toggle');
    if (toggleBtn) {
        toggleBtn.title = `Switch to ${currentTheme} Theme`;
    }
    
    // Update charts if they exist
    setTimeout(() => {
        updateChartsForTheme(newTheme);
    }, 100);
    
    // Remove transition class after theme change is complete
    setTimeout(() => {
        document.body.classList.remove('theme-changing');
    }, 300);
    
    // Show success notification with theme-appropriate emoji
    const themeEmoji = newTheme === 'dark' ? '🌙' : '☀️';
    showNotification(`${themeEmoji} Switched to ${newTheme} theme!`, 'success');
}

// Initialize theme on page load
function initializeTheme() {
    const defaultTheme = appState.theme;
    document.body.setAttribute('data-theme', defaultTheme);
    
    // Set initial theme icon
    const themeIcon = document.querySelector('.theme-icon');
    if (themeIcon) {
        if (defaultTheme === 'dark') {
            themeIcon.textContent = '🌙';
        } else {
            themeIcon.textContent = '☀️';
        }
    }
    
    // Set initial button title
    const toggleBtn = document.getElementById('theme-toggle');
    if (toggleBtn) {
        const oppositeTheme = defaultTheme === 'light' ? 'dark' : 'light';
        toggleBtn.title = `Switch to ${oppositeTheme} Theme`;
    }
}

// Update chart colors based on theme
function updateChartsForTheme(theme) {
    const isDark = theme === 'dark';
    const textColor = isDark ? 'rgba(255, 255, 255, 0.9)' : 'rgba(30, 41, 59, 0.9)';
    const gridColor = isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.1)';
    
    // Update existing charts
    Object.values(appState.charts).forEach(chart => {
        if (chart && chart.options) {
            // Update legend colors
            if (chart.options.plugins && chart.options.plugins.legend) {
                chart.options.plugins.legend.labels.color = textColor;
            }
            
            // Update scales colors
            if (chart.options.scales) {
                if (chart.options.scales.x) {
                    chart.options.scales.x.grid.color = gridColor;
                    chart.options.scales.x.ticks.color = textColor;
                }
                if (chart.options.scales.y) {
                    chart.options.scales.y.grid.color = gridColor;
                    chart.options.scales.y.ticks.color = textColor;
                }
            }
            
            // Update tooltip colors
            if (chart.options.plugins && chart.options.plugins.tooltip) {
                chart.options.plugins.tooltip.backgroundColor = isDark ? 'rgba(0, 0, 0, 0.8)' : 'rgba(255, 255, 255, 0.95)';
                chart.options.plugins.tooltip.titleColor = isDark ? 'white' : 'black';
                chart.options.plugins.tooltip.bodyColor = isDark ? 'white' : 'black';
                chart.options.plugins.tooltip.borderColor = isDark ? '#6366f1' : '#8b5cf6';
            }
            
            // Re-render chart
            chart.update('none');
        }
    });
}

// Notification System
function showNotification(message, type = 'success') {
    // Remove existing notification
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <span>${message}</span>
        <button onclick="this.parentElement.remove()" style="background: none; border: none; color: white; margin-left: 10px; cursor: pointer;">&times;</button>
    `;
    
    document.body.appendChild(notification);
    
    // Trigger animation
    setTimeout(() => notification.classList.add('show'), 100);
    
    // Auto remove after 3 seconds
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Floating Action Button
function showQuickAction() {
    const actions = [
        { label: '💪 Log Workout', action: () => { showSection('workouts'); showWorkoutForm(); } },
        { label: '🍽️ Log Meal', action: () => { showSection('nutrition'); showMealForm(); } },
        { label: '📊 View Progress', action: () => showSection('progress') },
        { label: '🏆 Check Achievements', action: () => showAchievements() }
    ];
    
    const actionMenu = document.createElement('div');
    actionMenu.className = 'quick-action-menu';
    actionMenu.style.cssText = `
        position: fixed;
        bottom: 100px;
        right: 30px;
        background: rgba(255, 255, 255, 0.1);
        backdrop-filter: blur(15px);
        border-radius: 15px;
        border: 1px solid rgba(255, 255, 255, 0.2);
        padding: 10px;
        z-index: 9999;
        animation: slideInFromRight 0.3s ease-out;
    `;
    
    actions.forEach((item, index) => {
        const button = document.createElement('button');
        button.innerHTML = item.label;
        button.style.cssText = `
            display: block;
            width: 200px;
            padding: 12px 16px;
            margin: 5px 0;
            background: rgba(255, 255, 255, 0.1);
            border: 1px solid rgba(255, 255, 255, 0.2);
            border-radius: 8px;
            color: white;
            cursor: pointer;
            transition: all 0.3s ease;
            animation: fadeInUp 0.3s ease-out ${index * 0.1}s both;
        `;
        
        button.addEventListener('mouseover', () => {
            button.style.background = 'rgba(255, 255, 255, 0.2)';
            button.style.transform = 'translateX(-5px)';
        });
        
        button.addEventListener('mouseout', () => {
            button.style.background = 'rgba(255, 255, 255, 0.1)';
            button.style.transform = 'translateX(0)';
        });
        
        button.onclick = () => {
            item.action();
            actionMenu.remove();
        };
        
        actionMenu.appendChild(button);
    });
    
    // Close menu when clicking outside
    const closeMenu = (e) => {
        if (!actionMenu.contains(e.target) && !e.target.classList.contains('fab')) {
            actionMenu.remove();
            document.removeEventListener('click', closeMenu);
        }
    };
    
    document.body.appendChild(actionMenu);
    setTimeout(() => document.addEventListener('click', closeMenu), 100);
}

// Achievement System
function checkAchievements() {
    const unlockedAchievements = [];
    
    ACHIEVEMENTS.forEach(achievement => {
        if (!appState.achievements.includes(achievement.id) && achievement.condition()) {
            appState.achievements.push(achievement.id);
            unlockedAchievements.push(achievement);
        }
    });
    
    unlockedAchievements.forEach(achievement => {
        showAchievementUnlock(achievement);
    });
}

function showAchievementUnlock(achievement) {
    const achievementModal = document.createElement('div');
    achievementModal.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%) scale(0);
        background: linear-gradient(135deg, #6366f1, #8b5cf6);
        padding: 30px;
        border-radius: 20px;
        text-align: center;
        color: white;
        z-index: 10000;
        animation: bounceIn 0.6s ease-out forwards;
        box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
    `;
    
    achievementModal.innerHTML = `
        <div style="font-size: 60px; margin-bottom: 15px;">${achievement.icon}</div>
        <h2 style="margin: 0 0 10px 0; font-size: 24px;">Achievement Unlocked!</h2>
        <h3 style="margin: 0 0 10px 0; color: #ffd700;">${achievement.name}</h3>
        <p style="margin: 0; opacity: 0.9;">${achievement.description}</p>
        <button onclick="this.parentElement.remove()" style="
            margin-top: 20px;
            padding: 8px 20px;
            background: rgba(255, 255, 255, 0.2);
            border: none;
            border-radius: 20px;
            color: white;
            cursor: pointer;
        ">Awesome!</button>
    `;
    
    document.body.appendChild(achievementModal);
    
    setTimeout(() => {
        achievementModal.style.animation = 'zoomOut 0.3s ease-in forwards';
        setTimeout(() => achievementModal.remove(), 300);
    }, 3000);
}

function showAchievements() {
    const modal = document.createElement('div');
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.8);
        backdrop-filter: blur(10px);
        z-index: 9999;
        display: flex;
        align-items: center;
        justify-content: center;
        animation: fadeIn 0.3s ease-out;
    `;
    
    const content = document.createElement('div');
    content.style.cssText = `
        background: rgba(255, 255, 255, 0.1);
        backdrop-filter: blur(15px);
        border-radius: 20px;
        border: 1px solid rgba(255, 255, 255, 0.2);
        padding: 30px;
        max-width: 500px;
        width: 90%;
        max-height: 80vh;
        overflow-y: auto;
        color: white;
    `;
    
    let achievementsHtml = '<h2 style="text-align: center; margin-bottom: 20px;">🏆 Your Achievements</h2>';
    
    ACHIEVEMENTS.forEach(achievement => {
        const unlocked = appState.achievements.includes(achievement.id);
        achievementsHtml += `
            <div style="
                display: flex;
                align-items: center;
                padding: 15px;
                margin: 10px 0;
                background: ${unlocked ? 'rgba(16, 185, 129, 0.2)' : 'rgba(255, 255, 255, 0.05)'};
                border-radius: 15px;
                border: 1px solid ${unlocked ? 'rgba(16, 185, 129, 0.3)' : 'rgba(255, 255, 255, 0.1)'};
                ${unlocked ? '' : 'opacity: 0.6;'}
            ">
                <div style="font-size: 30px; margin-right: 15px;">${unlocked ? achievement.icon : '🔒'}</div>
                <div>
                    <h4 style="margin: 0 0 5px 0;">${achievement.name}</h4>
                    <p style="margin: 0; font-size: 14px; opacity: 0.8;">${achievement.description}</p>
                    ${unlocked ? '<span style="color: #10b981; font-weight: bold;">✓ Unlocked</span>' : '<span style="opacity: 0.6;">Locked</span>'}
                </div>
            </div>
        `;
    });
    
    content.innerHTML = achievementsHtml + `
        <button onclick="this.closest('.modal').remove()" style="
            width: 100%;
            margin-top: 20px;
            padding: 12px;
            background: linear-gradient(135deg, #6366f1, #8b5cf6);
            border: none;
            border-radius: 10px;
            color: white;
            cursor: pointer;
            font-weight: bold;
        ">Close</button>
    `;
    
    modal.className = 'modal';
    modal.appendChild(content);
    document.body.appendChild(modal);
}

// Motivational Quote Rotation
function rotateMotivationalQuote() {
    const quoteElement = document.getElementById('quote-text');
    if (!quoteElement) return;
    
    appState.currentQuoteIndex = (appState.currentQuoteIndex + 1) % MOTIVATIONAL_QUOTES.length;
    const newQuote = MOTIVATIONAL_QUOTES[appState.currentQuoteIndex];
    
    quoteElement.style.opacity = '0';
    quoteElement.style.transform = 'translateY(20px)';
    
    setTimeout(() => {
        quoteElement.textContent = `"${newQuote}"`;
        quoteElement.style.opacity = '1';
        quoteElement.style.transform = 'translateY(0)';
    }, 300);
}

// Enhanced Animation Utilities
function animateNumber(element, start, end, duration = 1000) {
    const range = end - start;
    const increment = range / (duration / 16);
    let current = start;
    
    const timer = setInterval(() => {
        current += increment;
        if ((increment > 0 && current >= end) || (increment < 0 && current <= end)) {
            current = end;
            clearInterval(timer);
        }
        element.textContent = Math.round(current);
    }, 16);
}

function getWorkoutStreak() {
    // Simple implementation - count consecutive days with workouts
    let streak = 0;
    const today = new Date();
    
    for (let i = 0; i < 30; i++) {
        const checkDate = new Date(today);
        checkDate.setDate(today.getDate() - i);
        
        const hasWorkout = appState.workouts.some(workout => 
            isSameDay(new Date(workout.date), checkDate)
        );
        
        if (hasWorkout) {
            streak++;
        } else if (i > 0) {
            break;
        }
    }
    
    return streak;
}

function getMealStreak() {
    // Simple implementation - count consecutive days with meals logged
    let streak = 0;
    const today = new Date();
    
    for (let i = 0; i < 30; i++) {
        const checkDate = new Date(today);
        checkDate.setDate(today.getDate() - i);
        
        const hasMeals = appState.meals.some(meal => 
            isSameDay(new Date(meal.date), checkDate)
        );
        
        if (hasMeals) {
            streak++;
        } else if (i > 0) {
            break;
        }
    }
    
    return streak;
}

function checkWeeklyCalorieGoal() {
    if (!appState.user) return false;
    
    const weeklyGoal = appState.user.targetCalories * 7;
    const weeklyConsumed = appState.meals
        .filter(meal => {
            const mealDate = new Date(meal.date);
            const weekAgo = new Date();
            weekAgo.setDate(weekAgo.getDate() - 7);
            return mealDate >= weekAgo;
        })
        .reduce((sum, meal) => sum + meal.calories, 0);
    
    return Math.abs(weeklyConsumed - weeklyGoal) <= (weeklyGoal * 0.1); // Within 10%
}

// Utility Functions
function calculateBMR(weight, height, age, gender) {
    // Mifflin-St Jeor Equation
    let bmr;
    if (gender === 'male') {
        bmr = (10 * weight) + (6.25 * height) - (5 * age) + 5;
    } else {
        bmr = (10 * weight) + (6.25 * height) - (5 * age) - 161;
    }
    return bmr;
}

function calculateTDEE(bmr, activityLevel) {
    const multiplier = ACTIVITY_LEVELS[activityLevel].multiplier;
    return Math.round(bmr * multiplier);
}

function calculateTargetCalories(tdee, goal) {
    const goalData = FITNESS_GOALS[goal];
    if (goalData.calorie_deficit) {
        return tdee - goalData.calorie_deficit;
    } else if (goalData.calorie_surplus) {
        return tdee + goalData.calorie_surplus;
    }
    return tdee;
}

function calculateMacroTargets(calories, goal) {
    const macroSplit = FITNESS_GOALS[goal].macro_split;
    return {
        protein: Math.round((calories * macroSplit.protein / 100) / 4), // 4 calories per gram
        carbs: Math.round((calories * macroSplit.carbs / 100) / 4), // 4 calories per gram
        fat: Math.round((calories * macroSplit.fat / 100) / 9) // 9 calories per gram
    };
}

// Screen Management
function showRegistration() {
    // Add transition effect
    document.getElementById('welcome-screen').style.transition = 'all 0.5s ease-out';
    document.getElementById('welcome-screen').style.opacity = '0';
    document.getElementById('welcome-screen').style.transform = 'scale(0.95)';
    
    setTimeout(() => {
        hideAllScreens();
        const regScreen = document.getElementById('registration-screen');
        regScreen.classList.add('active');
        regScreen.style.opacity = '0';
        regScreen.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            regScreen.style.transition = 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
            regScreen.style.opacity = '1';
            regScreen.style.transform = 'translateY(0)';
        }, 50);
    }, 300);
}

function showApp() {
    // Epic entrance animation
    const currentScreen = document.querySelector('.screen.active');
    if (currentScreen) {
        currentScreen.style.transition = 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
        currentScreen.style.opacity = '0';
        currentScreen.style.transform = 'scale(1.1) rotate(2deg)';
    }
    
    setTimeout(() => {
        hideAllScreens();
        const appScreen = document.getElementById('app-screen');
        appScreen.classList.add('active');
        appScreen.style.opacity = '0';
        appScreen.style.transform = 'scale(0.9)';
        
        setTimeout(() => {
            appScreen.style.transition = 'all 0.8s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
            appScreen.style.opacity = '1';
            appScreen.style.transform = 'scale(1)';
            
            setTimeout(() => {
                appScreen.style.transition = '';
                showSection('dashboard');
                initializeApp();
                updateUserWelcome();
            }, 400);
        }, 100);
    }, 400);
}

// Update user welcome display
function updateUserWelcome() {
    const userWelcomeEl = document.getElementById('user-welcome');
    if (appState.user && userWelcomeEl) {
        userWelcomeEl.textContent = `Hello, ${appState.user.name}!`;
        userWelcomeEl.style.animation = 'fadeInRight 0.6s ease-out';
    }
}

// Logout functionality
function logout() {
    if (!appState.user) {
        showNotification('No user logged in! 🤔', 'error');
        return;
    }
    
    // Show confirmation dialog
    showLogoutConfirmation();
}

function showLogoutConfirmation() {
    const modal = document.createElement('div');
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.8);
        backdrop-filter: blur(10px);
        -webkit-backdrop-filter: blur(10px);
        z-index: 9999;
        display: flex;
        align-items: center;
        justify-content: center;
        animation: fadeIn 0.3s ease-out;
    `;
    
    const content = document.createElement('div');
    content.style.cssText = `
        background: rgba(255, 255, 255, 0.1);
        backdrop-filter: blur(15px);
        -webkit-backdrop-filter: blur(15px);
        border-radius: 20px;
        border: 1px solid rgba(255, 255, 255, 0.2);
        padding: 30px;
        max-width: 400px;
        width: 90%;
        text-align: center;
        color: white;
        animation: bounceIn 0.5s ease-out;
    `;
    
    content.innerHTML = `
        <div style="font-size: 48px; margin-bottom: 20px;">🚪</div>
        <h3 style="margin: 0 0 15px 0; font-size: 24px;">Ready to logout?</h3>
        <p style="margin: 0 0 25px 0; opacity: 0.8; line-height: 1.5;">Are you sure you want to logout, ${appState.user.name}?<br>Your progress will be saved for next time!</p>
        <div style="display: flex; gap: 15px; justify-content: center;">
            <button id="cancel-logout" style="
                padding: 12px 24px;
                background: rgba(255, 255, 255, 0.1);
                border: 1px solid rgba(255, 255, 255, 0.3);
                border-radius: 25px;
                color: white;
                cursor: pointer;
                font-weight: bold;
                transition: all 0.3s ease;
            ">Stay Logged In</button>
            <button id="confirm-logout" style="
                padding: 12px 24px;
                background: linear-gradient(135deg, #ef4444, #f59e0b);
                border: none;
                border-radius: 25px;
                color: white;
                cursor: pointer;
                font-weight: bold;
                transition: all 0.3s ease;
                box-shadow: 0 4px 15px rgba(239, 68, 68, 0.3);
            ">Yes, Logout</button>
        </div>
    `;
    
    modal.appendChild(content);
    document.body.appendChild(modal);
    
    // Add hover effects
    const cancelBtn = content.querySelector('#cancel-logout');
    const confirmBtn = content.querySelector('#confirm-logout');
    
    cancelBtn.addEventListener('mouseover', () => {
        cancelBtn.style.background = 'rgba(255, 255, 255, 0.2)';
        cancelBtn.style.transform = 'translateY(-2px)';
    });
    
    cancelBtn.addEventListener('mouseout', () => {
        cancelBtn.style.background = 'rgba(255, 255, 255, 0.1)';
        cancelBtn.style.transform = 'translateY(0)';
    });
    
    confirmBtn.addEventListener('mouseover', () => {
        confirmBtn.style.transform = 'translateY(-2px) scale(1.05)';
        confirmBtn.style.boxShadow = '0 6px 20px rgba(239, 68, 68, 0.4)';
    });
    
    confirmBtn.addEventListener('mouseout', () => {
        confirmBtn.style.transform = 'translateY(0) scale(1)';
        confirmBtn.style.boxShadow = '0 4px 15px rgba(239, 68, 68, 0.3)';
    });
    
    // Event listeners
    cancelBtn.onclick = () => {
        modal.style.animation = 'fadeOut 0.3s ease-in';
        setTimeout(() => modal.remove(), 300);
        showNotification('Welcome back! Let\'s keep going! 💪', 'success');
    };
    
    confirmBtn.onclick = () => {
        modal.remove();
        performLogout();
    };
    
    // Close on ESC key
    const handleKeyPress = (e) => {
        if (e.key === 'Escape') {
            modal.remove();
            document.removeEventListener('keydown', handleKeyPress);
        }
    };
    document.addEventListener('keydown', handleKeyPress);
}

function performLogout() {
    const userName = appState.user.name;
    
    // Show logout animation
    showLogoutAnimation();
    
    // Add logging out state to button
    const logoutBtn = document.querySelector('.logout-btn');
    if (logoutBtn) {
        logoutBtn.classList.add('logging-out');
        logoutBtn.innerHTML = `
            <div class="loading-spinner" style="width: 16px; height: 16px; border: 2px solid rgba(255,255,255,0.3); border-top: 2px solid #f59e0b;"></div>
            <span>Logging out...</span>
        `;
    }
    
    // Simulate logout process for better UX
    setTimeout(() => {
        // Clear all user data
        clearUserData();
        
        // Add transition class to app
        const appScreen = document.getElementById('app-screen');
        if (appScreen) {
            appScreen.classList.add('app-logout-transition');
        }
        
        // Return to welcome screen after animation
        setTimeout(() => {
            hideAllScreens();
            
            // Reset and show welcome screen
            const welcomeScreen = document.getElementById('welcome-screen');
            welcomeScreen.classList.add('active');
            welcomeScreen.style.opacity = '0';
            welcomeScreen.style.transform = 'scale(1.1)';
            
            setTimeout(() => {
                welcomeScreen.style.transition = 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
                welcomeScreen.style.opacity = '1';
                welcomeScreen.style.transform = 'scale(1)';
                
                // Reset app screen classes
                if (appScreen) {
                    appScreen.classList.remove('app-logout-transition');
                    appScreen.style.transition = '';
                    appScreen.style.opacity = '';
                    appScreen.style.transform = '';
                }
                
                setTimeout(() => {
                    welcomeScreen.style.transition = '';
                    showNotification(`See you later, ${userName}! 👋`, 'success');
                }, 600);
            }, 50);
        }, 600);
    }, 1500);
}

function showLogoutAnimation() {
    // Create floating logout animation
    const animation = document.createElement('div');
    animation.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        font-size: 60px;
        z-index: 10000;
        pointer-events: none;
        animation: logoutFloat 2s ease-in-out;
    `;
    animation.textContent = '👋';
    
    document.body.appendChild(animation);
    
    setTimeout(() => animation.remove(), 2000);
    
    // Add CSS for the animation
    if (!document.getElementById('logout-animations')) {
        const style = document.createElement('style');
        style.id = 'logout-animations';
        style.textContent = `
            @keyframes logoutFloat {
                0% { 
                    opacity: 0;
                    transform: translate(-50%, -50%) scale(0.5) rotate(-10deg);
                }
                50% { 
                    opacity: 1;
                    transform: translate(-50%, -50%) scale(1.2) rotate(5deg);
                }
                100% { 
                    opacity: 0;
                    transform: translate(-50%, -70%) scale(0.8) rotate(15deg);
                }
            }
            
            @keyframes fadeOut {
                from { opacity: 1; transform: scale(1); }
                to { opacity: 0; transform: scale(0.9); }
            }
            
            @keyframes fadeInRight {
                from { opacity: 0; transform: translateX(20px); }
                to { opacity: 1; transform: translateX(0); }
            }
        `;
        document.head.appendChild(style);
    }
}

function clearUserData() {
    // Reset application state to initial values
    const previousTheme = appState.theme; // Preserve theme preference
    
    appState = {
        user: null,
        workouts: [],
        meals: [],
        dailyStats: {
            calories: 0,
            protein: 0,
            carbs: 0,
            fat: 0,
            caloriesBurned: 0
        },
        charts: {},
        theme: previousTheme, // Maintain theme preference
        achievements: [],
        currentQuoteIndex: 0
    };
    
    // Maintain theme settings after logout
    document.body.setAttribute('data-theme', previousTheme);
    const themeIcon = document.querySelector('.theme-icon');
    if (themeIcon) {
        themeIcon.textContent = previousTheme === 'dark' ? '🌙' : '☀️';
    }
    
    // Clear all form inputs
    document.querySelectorAll('form').forEach(form => {
        form.reset();
    });
    
    // Hide any open forms
    const workoutFormContainer = document.getElementById('workout-form-container');
    const mealFormContainer = document.getElementById('meal-form-container');
    if (workoutFormContainer) workoutFormContainer.style.display = 'none';
    if (mealFormContainer) mealFormContainer.style.display = 'none';
    
    // Clear dynamic content
    const elementsToReset = [
        'recent-activity',
        'workout-list', 
        'meal-list',
        'workout-recommendations',
        'nutrition-recommendations',
        'profile-info',
        'goals-info'
    ];
    
    elementsToReset.forEach(id => {
        const element = document.getElementById(id);
        if (element) {
            element.innerHTML = '<p class="empty-state">Please create a profile to get started!</p>';
        }
    });
    
    // Reset progress bars
    const progressBars = document.querySelectorAll('.progress-fill');
    progressBars.forEach(bar => {
        bar.style.width = '0%';
    });
    
    // Reset stat displays
    const statsToReset = [
        'calories-consumed',
        'calories-burned',
        'workouts-today',
        'current-calories',
        'current-protein', 
        'current-carbs',
        'current-fat'
    ];
    
    statsToReset.forEach(id => {
        const element = document.getElementById(id);
        if (element) {
            element.textContent = '0';
        }
    });
    
    // Destroy existing charts
    Object.values(appState.charts).forEach(chart => {
        if (chart && chart.destroy) {
            chart.destroy();
        }
    });
    appState.charts = {};
    
    // Reset user welcome display
    const userWelcomeEl = document.getElementById('user-welcome');
    if (userWelcomeEl) {
        userWelcomeEl.textContent = 'Welcome!';
    }
    
    console.log('User data cleared successfully');
}

function hideAllScreens() {
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });
}

function showSection(sectionName) {
    // Hide all sections
    document.querySelectorAll('.content-section').forEach(section => {
        section.classList.remove('active');
    });
    
    // Show selected section
    document.getElementById(sectionName).classList.add('active');
    
    // Update navigation
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    document.querySelector(`[data-section="${sectionName}"]`).classList.add('active');
    
    // Initialize section-specific content
    if (sectionName === 'progress') {
        initializeCharts();
    } else if (sectionName === 'recommendations') {
        updateRecommendations();
    }
}

// Registration Form Handler
document.addEventListener('DOMContentLoaded', function() {
    // Initialize theme system first
    initializeTheme();
    
    // Initialize exercise options
    const exerciseSelect = document.getElementById('exercise-type');
    if (exerciseSelect) {
        SAMPLE_EXERCISES.forEach(exercise => {
            const option = document.createElement('option');
            option.value = exercise.name;
            option.textContent = `${exercise.name} (${exercise.category})`;
            exerciseSelect.appendChild(option);
        });
    }
    
    // Initialize food options
    const foodSelect = document.getElementById('food-item');
    if (foodSelect) {
        SAMPLE_FOODS.forEach(food => {
            const option = document.createElement('option');
            option.value = food.name;
            option.textContent = `${food.name} (${food.category})`;
            foodSelect.appendChild(option);
        });
    }
    
    // Form event listeners
    const registrationForm = document.getElementById('registration-form');
    if (registrationForm) {
        registrationForm.addEventListener('submit', handleRegistration);
    }
    
    const workoutForm = document.getElementById('workout-form');
    if (workoutForm) {
        workoutForm.addEventListener('submit', handleWorkoutSubmission);
    }
    
    const mealForm = document.getElementById('meal-form');
    if (mealForm) {
        mealForm.addEventListener('submit', handleMealSubmission);
    }
    
    // Food selection change handlers
    const foodItemSelect = document.getElementById('food-item');
    const portionInput = document.getElementById('portion');
    
    if (foodItemSelect) {
        foodItemSelect.addEventListener('change', updateNutritionPreview);
    }
    if (portionInput) {
        portionInput.addEventListener('input', updateNutritionPreview);
    }
    
    // Add smooth theme transition effects to existing elements
    addThemeTransitionEffects();
});

// Add transition effects for theme changes
function addThemeTransitionEffects() {
    const elementsToAnimate = [
        '.welcome-container',
        '.registration-form-container', 
        '.main-content',
        '.dashboard-card',
        '.card',
        '.form-control',
        '.btn'
    ];
    
    elementsToAnimate.forEach(selector => {
        const elements = document.querySelectorAll(selector);
        elements.forEach(element => {
            if (element) {
                element.style.transition = 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)';
            }
        });
    });
}

function handleRegistration(event) {
    event.preventDefault();
    
    const formData = new FormData(event.target);
    const userData = {
        name: document.getElementById('name').value,
        age: parseInt(document.getElementById('age').value),
        weight: parseFloat(document.getElementById('weight').value),
        height: parseInt(document.getElementById('height').value),
        gender: document.getElementById('gender').value,
        activityLevel: document.getElementById('activity-level').value,
        fitnessGoal: document.getElementById('fitness-goal').value,
        dietaryPreference: document.getElementById('dietary-preference').value
    };
    
    // Calculate user's nutritional needs
    const bmr = calculateBMR(userData.weight, userData.height, userData.age, userData.gender);
    const tdee = calculateTDEE(bmr, userData.activityLevel);
    const targetCalories = calculateTargetCalories(tdee, userData.fitnessGoal);
    const macroTargets = calculateMacroTargets(targetCalories, userData.fitnessGoal);
    
    userData.bmr = bmr;
    userData.tdee = tdee;
    userData.targetCalories = targetCalories;
    userData.macroTargets = macroTargets;
    
    appState.user = userData;
    
    showApp();
}

// App Initialization  
function initializeApp() {
    updateDashboard();
    updateProfileSection();
    updateNutritionTargets();
    updateUserWelcome();
    
    // Initialize theme system
    initializeTheme();
    
    // Start quote rotation
    setInterval(rotateMotivationalQuote, 10000); // Change quote every 10 seconds
    
    // Add entrance animations to dashboard cards
    setTimeout(() => {
        document.querySelectorAll('.dashboard-card').forEach((card, index) => {
            card.style.animation = `fadeInUp 0.6s ease-out ${index * 0.1}s both`;
        });
    }, 100);
    
    // Check achievements on load
    checkAchievements();
    
    // Setup theme-aware interactions
    setupThemeInteractions();
    
    const welcomeMessage = appState.user ? 
        `Welcome back, ${appState.user.name}! Ready to crush your goals? 💪` :
        'Welcome back! Ready to crush your goals! 💪';
    showNotification(welcomeMessage, 'success');
}

// Setup theme-aware interactions
function setupThemeInteractions() {
    // Add hover effects that respect theme
    document.addEventListener('mouseover', (e) => {
        if (e.target.classList.contains('theme-toggle-btn')) {
            const isDark = appState.theme === 'dark';
            e.target.style.boxShadow = isDark ? 
                '0 8px 20px rgba(255, 255, 255, 0.2)' : 
                '0 8px 20px rgba(0, 0, 0, 0.15)';
        }
    });
    
    document.addEventListener('mouseout', (e) => {
        if (e.target.classList.contains('theme-toggle-btn')) {
            e.target.style.boxShadow = '';
        }
    });
}

function updateDashboard() {
    if (!appState.user) return;
    
    // Update calorie targets with animations
    const calorieTargetEl = document.getElementById('calorie-target');
    const targetCaloriesEl = document.getElementById('target-calories');
    
    if (calorieTargetEl) {
        animateNumber(calorieTargetEl, 0, appState.user.targetCalories, 800);
    }
    if (targetCaloriesEl) {
        animateNumber(targetCaloriesEl, 0, appState.user.targetCalories, 800);
    }
    
    // Update daily stats with animations
    const caloriesConsumedEl = document.getElementById('calories-consumed');
    const caloriesBurnedEl = document.getElementById('calories-burned');
    const workoutsTodayEl = document.getElementById('workouts-today');
    
    if (caloriesConsumedEl) {
        animateNumber(caloriesConsumedEl, 0, appState.dailyStats.calories, 1000);
    }
    if (caloriesBurnedEl) {
        animateNumber(caloriesBurnedEl, 0, appState.dailyStats.caloriesBurned, 1000);
    }
    if (workoutsTodayEl) {
        const todayWorkouts = appState.workouts.filter(w => isToday(new Date(w.date))).length;
        animateNumber(workoutsTodayEl, 0, todayWorkouts, 800);
    }
    
    updateRecentActivity();
    
    // Add pulse animation to stats when they update
    [caloriesConsumedEl, caloriesBurnedEl, workoutsTodayEl].forEach(el => {
        if (el) {
            el.style.animation = 'pulse 0.6s ease-in-out';
            setTimeout(() => el.style.animation = '', 600);
        }
    });
}

function updateRecentActivity() {
    const recentActivityDiv = document.getElementById('recent-activity');
    const recentWorkouts = appState.workouts.slice(-3);
    const recentMeals = appState.meals.slice(-3);
    
    if (recentWorkouts.length === 0 && recentMeals.length === 0) {
        recentActivityDiv.innerHTML = '<p class="empty-state">No recent activity. Start logging your workouts and meals!</p>';
        return;
    }
    
    let html = '';
    
    recentWorkouts.forEach(workout => {
        html += `
            <div class="workout-item">
                <div class="item-info">
                    <h4>🏃 ${workout.exercise}</h4>
                    <div class="item-details">${workout.duration} min • ${workout.intensity} intensity</div>
                </div>
                <div class="item-stats">
                    <strong>${workout.caloriesBurned} cal</strong>
                </div>
            </div>
        `;
    });
    
    recentMeals.forEach(meal => {
        html += `
            <div class="meal-item">
                <div class="item-info">
                    <h4>🍽️ ${meal.mealType}</h4>
                    <div class="item-details">${meal.food} (${meal.portion}g)</div>
                </div>
                <div class="item-stats">
                    <strong>${meal.calories} cal</strong>
                </div>
            </div>
        `;
    });
    
    recentActivityDiv.innerHTML = html;
}

// Workout Management
function showWorkoutForm() {
    document.getElementById('workout-form-container').style.display = 'block';
}

function hideWorkoutForm() {
    document.getElementById('workout-form-container').style.display = 'none';
    document.getElementById('workout-form').reset();
}

function handleWorkoutSubmission(event) {
    event.preventDefault();
    
    const exerciseName = document.getElementById('exercise-type').value;
    const duration = parseInt(document.getElementById('duration').value);
    const intensity = document.getElementById('intensity').value;
    
    const exercise = SAMPLE_EXERCISES.find(ex => ex.name === exerciseName);
    const caloriesBurned = Math.round(exercise.intensity_levels[intensity] * duration);
    
    const workout = {
        id: Date.now(),
        exercise: exerciseName,
        category: exercise.category,
        duration: duration,
        intensity: intensity,
        caloriesBurned: caloriesBurned,
        date: new Date().toISOString()
    };
    
    appState.workouts.push(workout);
    appState.dailyStats.caloriesBurned += caloriesBurned;
    
    hideWorkoutForm();
    updateWorkoutList();
    updateDashboard();
    
    // Check achievements
    checkAchievements();
    
    // Show success notification with encouragement
    const encouragement = [
        `Great job! You burned ${caloriesBurned} calories! 🔥`,
        `${duration} minutes of ${exerciseName} - You're unstoppable! 💪`,
        `Amazing ${intensity} intensity workout! Keep it up! ⚡`,
        `Workout logged! You're one step closer to your goals! 🎯`
    ];
    
    const randomEncouragement = encouragement[Math.floor(Math.random() * encouragement.length)];
    showNotification(randomEncouragement, 'success');
}

function updateWorkoutList() {
    const workoutListDiv = document.getElementById('workout-list');
    const todayWorkouts = appState.workouts.filter(w => isToday(new Date(w.date)));
    
    if (todayWorkouts.length === 0) {
        workoutListDiv.innerHTML = '<p class="empty-state">No workouts logged today.</p>';
        return;
    }
    
    let html = '';
    todayWorkouts.forEach(workout => {
        html += `
            <div class="workout-item">
                <div class="item-info">
                    <h4>${workout.exercise}</h4>
                    <div class="item-details">${workout.duration} minutes • ${workout.intensity} intensity • ${workout.category}</div>
                </div>
                <div class="item-stats">
                    <strong>${workout.caloriesBurned} calories</strong>
                </div>
            </div>
        `;
    });
    
    workoutListDiv.innerHTML = html;
}

// Meal Management
function showMealForm() {
    document.getElementById('meal-form-container').style.display = 'block';
}

function hideMealForm() {
    document.getElementById('meal-form-container').style.display = 'none';
    document.getElementById('meal-form').reset();
    document.getElementById('nutrition-preview').style.display = 'none';
}

function updateNutritionPreview() {
    const foodName = document.getElementById('food-item').value;
    const portion = parseFloat(document.getElementById('portion').value) || 100;
    
    if (!foodName) {
        document.getElementById('nutrition-preview').style.display = 'none';
        return;
    }
    
    const food = SAMPLE_FOODS.find(f => f.name === foodName);
    const multiplier = portion / 100;
    
    const calories = Math.round(food.calories_per_100g * multiplier);
    const protein = Math.round(food.protein * multiplier * 10) / 10;
    const carbs = Math.round(food.carbs * multiplier * 10) / 10;
    const fat = Math.round(food.fat * multiplier * 10) / 10;
    
    document.getElementById('preview-calories').textContent = calories;
    document.getElementById('preview-protein').textContent = protein + 'g';
    document.getElementById('preview-carbs').textContent = carbs + 'g';
    document.getElementById('preview-fat').textContent = fat + 'g';
    
    document.getElementById('nutrition-preview').style.display = 'block';
}

function handleMealSubmission(event) {
    event.preventDefault();
    
    const mealType = document.getElementById('meal-type').value;
    const foodName = document.getElementById('food-item').value;
    const portion = parseFloat(document.getElementById('portion').value);
    
    const food = SAMPLE_FOODS.find(f => f.name === foodName);
    const multiplier = portion / 100;
    
    const meal = {
        id: Date.now(),
        mealType: mealType,
        food: foodName,
        portion: portion,
        calories: Math.round(food.calories_per_100g * multiplier),
        protein: Math.round(food.protein * multiplier * 10) / 10,
        carbs: Math.round(food.carbs * multiplier * 10) / 10,
        fat: Math.round(food.fat * multiplier * 10) / 10,
        date: new Date().toISOString()
    };
    
    appState.meals.push(meal);
    
    // Update daily stats
    appState.dailyStats.calories += meal.calories;
    appState.dailyStats.protein += meal.protein;
    appState.dailyStats.carbs += meal.carbs;
    appState.dailyStats.fat += meal.fat;
    
    hideMealForm();
    updateMealList();
    updateNutritionProgress();
    updateDashboard();
    
    // Check achievements
    checkAchievements();
    
    // Show success notification
    const mealEmojis = {
        breakfast: '🌅',
        lunch: '☀️', 
        dinner: '🌙',
        snack: '🍎'
    };
    
    const emoji = mealEmojis[mealType] || '🍽️';
    showNotification(`${emoji} ${mealType} logged! +${meal.calories} calories`, 'success');
}

function updateMealList() {
    const mealListDiv = document.getElementById('meal-list');
    const todayMeals = appState.meals.filter(m => isToday(new Date(m.date)));
    
    if (todayMeals.length === 0) {
        mealListDiv.innerHTML = '<p class="empty-state">No meals logged today.</p>';
        return;
    }
    
    let html = '';
    todayMeals.forEach(meal => {
        html += `
            <div class="meal-item">
                <div class="item-info">
                    <h4>${meal.mealType} - ${meal.food}</h4>
                    <div class="item-details">${meal.portion}g • P: ${meal.protein}g • C: ${meal.carbs}g • F: ${meal.fat}g</div>
                </div>
                <div class="item-stats">
                    <strong>${meal.calories} calories</strong>
                </div>
            </div>
        `;
    });
    
    mealListDiv.innerHTML = html;
}

function updateNutritionTargets() {
    if (!appState.user) return;
    
    document.getElementById('target-calories').textContent = appState.user.targetCalories;
    document.getElementById('target-protein').textContent = appState.user.macroTargets.protein + 'g';
    document.getElementById('target-carbs').textContent = appState.user.macroTargets.carbs + 'g';
    document.getElementById('target-fat').textContent = appState.user.macroTargets.fat + 'g';
}

function updateNutritionProgress() {
    if (!appState.user) return;
    
    const caloriesPercent = (appState.dailyStats.calories / appState.user.targetCalories) * 100;
    const proteinPercent = (appState.dailyStats.protein / appState.user.macroTargets.protein) * 100;
    const carbsPercent = (appState.dailyStats.carbs / appState.user.macroTargets.carbs) * 100;
    const fatPercent = (appState.dailyStats.fat / appState.user.macroTargets.fat) * 100;
    
    document.getElementById('calories-progress').style.width = Math.min(caloriesPercent, 100) + '%';
    document.getElementById('protein-progress').style.width = Math.min(proteinPercent, 100) + '%';
    document.getElementById('carbs-progress').style.width = Math.min(carbsPercent, 100) + '%';
    document.getElementById('fat-progress').style.width = Math.min(fatPercent, 100) + '%';
    
    document.getElementById('current-calories').textContent = appState.dailyStats.calories;
    document.getElementById('current-protein').textContent = appState.dailyStats.protein + 'g';
    document.getElementById('current-carbs').textContent = appState.dailyStats.carbs + 'g';
    document.getElementById('current-fat').textContent = appState.dailyStats.fat + 'g';
}

// Recommendations
function updateRecommendations() {
    if (!appState.user) return;
    
    const goal = appState.user.fitnessGoal;
    
    // Workout recommendations
    const workoutRecommendations = RECOMMENDATIONS.workout_suggestions[goal];
    const workoutDiv = document.getElementById('workout-recommendations');
    let workoutHtml = '';
    
    workoutRecommendations.forEach(rec => {
        workoutHtml += `<div class="recommendation-item">${rec}</div>`;
    });
    
    workoutDiv.innerHTML = workoutHtml;
    
    // Nutrition recommendations
    const nutritionRecommendations = RECOMMENDATIONS.nutrition_tips[goal];
    const nutritionDiv = document.getElementById('nutrition-recommendations');
    let nutritionHtml = '';
    
    nutritionRecommendations.forEach(rec => {
        nutritionHtml += `<div class="recommendation-item">${rec}</div>`;
    });
    
    nutritionDiv.innerHTML = nutritionHtml;
    
    // Motivational message based on progress
    updateMotivationalMessage();
}

function updateMotivationalMessage() {
    const messages = [
        "Great job staying consistent with your fitness journey! 💪",
        "Remember: progress, not perfection. You're doing amazing! 🌟",
        "Every workout counts, no matter how small. Keep it up! 🚀",
        "Consistency is the key to success. You've got this! ⭐",
        "Your dedication to health is inspiring. Keep moving forward! 🎯"
    ];
    
    const randomMessage = messages[Math.floor(Math.random() * messages.length)];
    document.getElementById('motivation-message').innerHTML = `<p>${randomMessage}</p>`;
}

// Charts
function initializeCharts() {
    initializeCaloriesChart();
    initializeWorkoutChart();
    initializeMacroChart();
}

function initializeCaloriesChart() {
    const ctx = document.getElementById('calories-chart').getContext('2d');
    
    if (appState.charts.caloriesChart) {
        appState.charts.caloriesChart.destroy();
    }
    
    const last7Days = getLast7Days();
    const calorieData = last7Days.map(date => {
        const dayMeals = appState.meals.filter(meal => isSameDay(new Date(meal.date), date));
        return dayMeals.reduce((sum, meal) => sum + meal.calories, 0);
    });
    
    // Theme-aware colors
    const isDark = appState.theme === 'dark';
    const textColor = isDark ? 'rgba(255, 255, 255, 0.9)' : 'rgba(30, 41, 59, 0.9)';
    const gridColor = isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.1)';
    
    // Create gradient
    const gradient = ctx.createLinearGradient(0, 0, 0, 300);
    gradient.addColorStop(0, 'rgba(99, 102, 241, 0.8)');
    gradient.addColorStop(0.5, 'rgba(139, 92, 246, 0.4)');
    gradient.addColorStop(1, 'rgba(6, 182, 212, 0.1)');
    
    const borderGradient = ctx.createLinearGradient(0, 0, 0, 300);
    borderGradient.addColorStop(0, '#6366f1');
    borderGradient.addColorStop(0.5, '#8b5cf6');
    borderGradient.addColorStop(1, '#06b6d4');
    
    appState.charts.caloriesChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: last7Days.map(date => {
                const day = date.toLocaleDateString('en', { weekday: 'short' });
                const dateNum = date.getDate();
                return `${day} ${dateNum}`;
            }),
            datasets: [{
                label: '🔥 Calories Consumed',
                data: calorieData,
                borderColor: borderGradient,
                backgroundColor: gradient,
                borderWidth: 3,
                fill: true,
                tension: 0.4,
                pointBackgroundColor: '#ffffff',
                pointBorderColor: '#6366f1',
                pointBorderWidth: 3,
                pointRadius: 6,
                pointHoverRadius: 8,
                pointHoverBackgroundColor: '#6366f1',
                pointHoverBorderColor: '#ffffff',
                pointHoverBorderWidth: 3
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: true,
                    labels: {
                        color: textColor,
                        font: {
                            size: 14,
                            weight: 'bold'
                        }
                    }
                },
                tooltip: {
                    backgroundColor: isDark ? 'rgba(0, 0, 0, 0.8)' : 'rgba(255, 255, 255, 0.95)',
                    titleColor: isDark ? 'white' : 'black',
                    bodyColor: isDark ? 'white' : 'black',
                    borderColor: '#6366f1',
                    borderWidth: 2,
                    cornerRadius: 10,
                    displayColors: false
                }
            },
            scales: {
                x: {
                    grid: {
                        color: gridColor,
                        drawBorder: false
                    },
                    ticks: {
                        color: textColor,
                        font: {
                            weight: 'bold'
                        }
                    }
                },
                y: {
                    beginAtZero: true,
                    grid: {
                        color: gridColor,
                        drawBorder: false
                    },
                    ticks: {
                        color: textColor,
                        font: {
                            weight: 'bold'
                        }
                    }
                }
            },
            animation: {
                duration: 2000,
                easing: 'easeInOutQuart'
            }
        }
    });
}

function initializeWorkoutChart() {
    const ctx = document.getElementById('workout-chart').getContext('2d');
    
    if (appState.charts.workoutChart) {
        appState.charts.workoutChart.destroy();
    }
    
    const last7Days = getLast7Days();
    const workoutData = last7Days.map(date => {
        return appState.workouts.filter(workout => isSameDay(new Date(workout.date), date)).length;
    });
    
    // Theme-aware colors
    const isDark = appState.theme === 'dark';
    const textColor = isDark ? 'rgba(255, 255, 255, 0.9)' : 'rgba(30, 41, 59, 0.9)';
    const gridColor = isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.1)';
    
    // Create gradient for bars
    const barGradient = ctx.createLinearGradient(0, 0, 0, 300);
    barGradient.addColorStop(0, '#10b981');
    barGradient.addColorStop(0.5, '#06b6d4');
    barGradient.addColorStop(1, '#3b82f6');
    
    appState.charts.workoutChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: last7Days.map(date => {
                const day = date.toLocaleDateString('en', { weekday: 'short' });
                const dateNum = date.getDate();
                return `${day} ${dateNum}`;
            }),
            datasets: [{
                label: '💪 Workouts Completed',
                data: workoutData,
                backgroundColor: barGradient,
                borderColor: '#ffffff',
                borderWidth: 2,
                borderRadius: 8,
                borderSkipped: false,
                hoverBackgroundColor: '#f59e0b',
                hoverBorderColor: '#ffffff',
                hoverBorderWidth: 3
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: true,
                    labels: {
                        color: textColor,
                        font: {
                            size: 14,
                            weight: 'bold'
                        }
                    }
                },
                tooltip: {
                    backgroundColor: isDark ? 'rgba(0, 0, 0, 0.8)' : 'rgba(255, 255, 255, 0.95)',
                    titleColor: isDark ? 'white' : 'black',
                    bodyColor: isDark ? 'white' : 'black',
                    borderColor: '#10b981',
                    borderWidth: 2,
                    cornerRadius: 10,
                    displayColors: false
                }
            },
            scales: {
                x: {
                    grid: {
                        color: gridColor,
                        drawBorder: false
                    },
                    ticks: {
                        color: textColor,
                        font: {
                            weight: 'bold'
                        }
                    }
                },
                y: {
                    beginAtZero: true,
                    grid: {
                        color: gridColor,
                        drawBorder: false
                    },
                    ticks: {
                        stepSize: 1,
                        color: textColor,
                        font: {
                            weight: 'bold'
                        }
                    }
                }
            },
            animation: {
                duration: 1500,
                easing: 'easeOutBounce'
            }
        }
    });
}

function initializeMacroChart() {
    const ctx = document.getElementById('macro-chart').getContext('2d');
    
    if (appState.charts.macroChart) {
        appState.charts.macroChart.destroy();
    }
    
    const proteinCalories = appState.dailyStats.protein * 4;
    const carbsCalories = appState.dailyStats.carbs * 4;
    const fatCalories = appState.dailyStats.fat * 9;
    const total = proteinCalories + carbsCalories + fatCalories;
    
    appState.charts.macroChart = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['🥩 Protein', '🍞 Carbs', '🥑 Fats'],
            datasets: [{
                data: [proteinCalories, carbsCalories, fatCalories],
                backgroundColor: [
                    '#6366f1',
                    '#10b981', 
                    '#f59e0b'
                ],
                borderColor: '#ffffff',
                borderWidth: 3,
                hoverBackgroundColor: [
                    '#8b5cf6',
                    '#06b6d4',
                    '#fbbf24'
                ],
                hoverBorderWidth: 4,
                cutout: '70%'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: true,
                    position: 'bottom',
                    labels: {
                        color: appState.theme === 'dark' ? 'rgba(255, 255, 255, 0.9)' : 'rgba(30, 41, 59, 0.9)',
                        font: {
                            size: 14,
                            weight: 'bold'
                        },
                        padding: 20,
                        usePointStyle: true,
                        pointStyle: 'circle'
                    }
                },
                tooltip: {
                    backgroundColor: appState.theme === 'dark' ? 'rgba(0, 0, 0, 0.8)' : 'rgba(255, 255, 255, 0.95)',
                    titleColor: appState.theme === 'dark' ? 'white' : 'black',
                    bodyColor: appState.theme === 'dark' ? 'white' : 'black',
                    borderColor: '#6366f1',
                    borderWidth: 2,
                    cornerRadius: 10,
                    callbacks: {
                        label: function(context) {
                            const percentage = total > 0 ? ((context.parsed / total) * 100).toFixed(1) : 0;
                            return `${context.label}: ${context.parsed}cal (${percentage}%)`;
                        }
                    }
                }
            },
            animation: {
                animateRotate: true,
                duration: 2000,
                easing: 'easeInOutQuart'
            }
        },
        plugins: [{
            id: 'centerText',
            beforeDraw: function(chart) {
                const ctx = chart.ctx;
                ctx.restore();
                const fontSize = (chart.height / 300).toFixed(2);
                ctx.font = fontSize + "em Poppins";
                ctx.textBaseline = "middle";
                ctx.fillStyle = appState.theme === 'dark' ? 'rgba(255, 255, 255, 0.9)' : 'rgba(30, 41, 59, 0.9)';
                ctx.textAlign = 'center';
                
                const text = total > 0 ? `${total}\ncal` : 'No data';
                const centerX = ((chart.chartArea.left + chart.chartArea.right) / 2);
                const centerY = ((chart.chartArea.top + chart.chartArea.bottom) / 2);
                
                const lines = text.split('\n');
                lines.forEach((line, index) => {
                    ctx.fillText(line, centerX, centerY + (index - 0.5) * 20);
                });
                
                ctx.save();
            }
        }]
    });
}

// Profile Management
function updateProfileSection() {
    if (!appState.user) return;
    
    const profileInfoDiv = document.getElementById('profile-info');
    const goalsInfoDiv = document.getElementById('goals-info');
    
    profileInfoDiv.innerHTML = `
        <div class="profile-detail">
            <span>Name:</span>
            <strong>${appState.user.name}</strong>
        </div>
        <div class="profile-detail">
            <span>Age:</span>
            <strong>${appState.user.age} years</strong>
        </div>
        <div class="profile-detail">
            <span>Weight:</span>
            <strong>${appState.user.weight} kg</strong>
        </div>
        <div class="profile-detail">
            <span>Height:</span>
            <strong>${appState.user.height} cm</strong>
        </div>
        <div class="profile-detail">
            <span>Activity Level:</span>
            <strong>${ACTIVITY_LEVELS[appState.user.activityLevel].description}</strong>
        </div>
        <div class="profile-detail">
            <span>Dietary Preference:</span>
            <strong>${appState.user.dietaryPreference}</strong>
        </div>
    `;
    
    goalsInfoDiv.innerHTML = `
        <div class="profile-detail">
            <span>Primary Goal:</span>
            <strong>${FITNESS_GOALS[appState.user.fitnessGoal].name}</strong>
        </div>
        <div class="profile-detail">
            <span>Daily Calorie Target:</span>
            <strong>${appState.user.targetCalories} cal</strong>
        </div>
        <div class="profile-detail">
            <span>Protein Target:</span>
            <strong>${appState.user.macroTargets.protein}g</strong>
        </div>
        <div class="profile-detail">
            <span>Carbs Target:</span>
            <strong>${appState.user.macroTargets.carbs}g</strong>
        </div>
        <div class="profile-detail">
            <span>Fat Target:</span>
            <strong>${appState.user.macroTargets.fat}g</strong>
        </div>
    `;
}

function editProfile() {
    alert('Profile editing feature would open a modal form here. For this demo, please refresh the page to create a new profile.');
}

// Export Progress
function exportProgress() {
    if (!appState.user) {
        showNotification('Please create a profile first! 👤', 'error');
        return;
    }
    
    // Show loading state
    const exportBtn = event.target;
    const originalText = exportBtn.innerHTML;
    exportBtn.innerHTML = '<div class="loading-spinner"></div> Generating...';
    exportBtn.disabled = true;
    
    // Simulate processing time for better UX
    setTimeout(() => {
        const workoutStreak = getWorkoutStreak();
        const mealStreak = getMealStreak();
        const totalCaloriesBurned = appState.workouts.reduce((sum, workout) => sum + workout.caloriesBurned, 0);
        const averageDailyCalories = appState.meals.length > 0 ? 
            appState.meals.reduce((sum, meal) => sum + meal.calories, 0) / appState.meals.length : 0;
        
        const progressData = {
            exportInfo: {
                appName: 'FitTracker Pro',
                exportDate: new Date().toLocaleDateString(),
                exportTime: new Date().toLocaleTimeString(),
                version: '2.0.0'
            },
            user: {
                name: appState.user.name,
                age: appState.user.age,
                fitnessGoal: appState.user.fitnessGoal,
                targetCalories: appState.user.targetCalories,
                bmr: appState.user.bmr,
                tdee: appState.user.tdee
            },
            statistics: {
                totalWorkouts: appState.workouts.length,
                totalMeals: appState.meals.length,
                workoutStreak: workoutStreak,
                mealStreak: mealStreak,
                totalCaloriesBurned: totalCaloriesBurned,
                averageDailyCalories: Math.round(averageDailyCalories),
                achievements: appState.achievements
            },
            currentStats: {
                todayCalories: appState.dailyStats.calories,
                todayProtein: appState.dailyStats.protein,
                todayCarbs: appState.dailyStats.carbs,
                todayFat: appState.dailyStats.fat,
                todayCaloriesBurned: appState.dailyStats.caloriesBurned
            },
            recentWorkouts: appState.workouts.slice(-10),
            recentMeals: appState.meals.slice(-10)
        };
        
        const dataStr = JSON.stringify(progressData, null, 2);
        const dataBlob = new Blob([dataStr], {type: 'application/json'});
        
        const link = document.createElement('a');
        link.href = URL.createObjectURL(dataBlob);
        link.download = `fitness-progress-${appState.user.name}-${new Date().toISOString().split('T')[0]}.json`;
        
        // Trigger download
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        
        // Reset button
        exportBtn.innerHTML = originalText;
        exportBtn.disabled = false;
        
        showNotification('📁 Progress report exported successfully!', 'success');
    }, 1500);
}

// Enhanced Section Transitions
function showSection(sectionName) {
    // Hide all sections with fade out
    document.querySelectorAll('.content-section').forEach(section => {
        if (section.classList.contains('active')) {
            section.style.opacity = '0';
            section.style.transform = 'translateX(-20px)';
            setTimeout(() => {
                section.classList.remove('active');
                section.style.opacity = '';
                section.style.transform = '';
            }, 200);
        }
    });
    
    // Show selected section with fade in
    setTimeout(() => {
        const targetSection = document.getElementById(sectionName);
        if (targetSection) {
            targetSection.classList.add('active');
            targetSection.style.opacity = '0';
            targetSection.style.transform = 'translateX(20px)';
            
            setTimeout(() => {
                targetSection.style.transition = 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)';
                targetSection.style.opacity = '1';
                targetSection.style.transform = 'translateX(0)';
                
                setTimeout(() => {
                    targetSection.style.transition = '';
                }, 300);
            }, 50);
        }
    }, 200);
    
    // Update navigation with smooth transition
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.style.transition = 'all 0.3s ease';
        btn.classList.remove('active');
    });
    
    const activeBtn = document.querySelector(`[data-section="${sectionName}"]`);
    if (activeBtn) {
        setTimeout(() => activeBtn.classList.add('active'), 100);
    }
    
    // Initialize section-specific content with enhanced animations
    if (sectionName === 'progress') {
        setTimeout(() => {
            initializeCharts();
            // Animate chart containers
            document.querySelectorAll('.chart-container').forEach((container, index) => {
                container.style.opacity = '0';
                container.style.transform = 'scale(0.8)';
                setTimeout(() => {
                    container.style.transition = 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
                    container.style.opacity = '1';
                    container.style.transform = 'scale(1)';
                }, index * 200);
            });
        }, 300);
    } else if (sectionName === 'recommendations') {
        setTimeout(() => {
            updateRecommendations();
            // Animate recommendation items
            document.querySelectorAll('.recommendation-item').forEach((item, index) => {
                item.style.opacity = '0';
                item.style.transform = 'translateY(20px)';
                setTimeout(() => {
                    item.style.transition = 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)';
                    item.style.opacity = '1';
                    item.style.transform = 'translateY(0)';
                }, index * 100);
            });
        }, 300);
    }
    
    // Add navigation feedback with theme-appropriate emoji
    const sectionEmoji = {
        'dashboard': '📊',
        'workouts': '💪', 
        'nutrition': '🍎',
        'recommendations': '🤖',
        'progress': '📈',
        'profile': '👤'
    };
    
    const emoji = sectionEmoji[sectionName] || '🚀';
    showNotification(`${emoji} Switched to ${sectionName}!`, 'success');
}

// Utility Functions
function isToday(date) {
    const today = new Date();
    return date.getDate() === today.getDate() &&
           date.getMonth() === today.getMonth() &&
           date.getFullYear() === today.getFullYear();
}

function isSameDay(date1, date2) {
    return date1.getDate() === date2.getDate() &&
           date1.getMonth() === date2.getMonth() &&
           date1.getFullYear() === date2.getFullYear();
}

function getLast7Days() {
    const days = [];
    for (let i = 6; i >= 0; i--) {
        const date = new Date();
        date.setDate(date.getDate() - i);
        days.push(date);
    }
    return days;
}