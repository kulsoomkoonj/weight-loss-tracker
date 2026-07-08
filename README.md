# Sehat Companion - Weight Loss & Calorie Tracker

Sehat Companion is a premium, fully responsive client-side Single Page Application (SPA) designed to help users reach their target weight using portion control, calorie tracking, and customized meal advice tailored specifically for **Pakistani Cuisine**. 

The app features a **Live AI Food Calorie Scanner** integrated with the Google Gemini 1.5 Flash API to analyze food pictures and estimate caloric breakdowns on the fly.

---

## 🌟 Key Features

1. **Interactive Onboarding (Mifflin-St Jeor Math)**:
   - Evaluates Gender, Age, Height, Weight, and Target weight.
   - Calculates exact BMR, TDEE, and safe daily calorie targets.
   - Generates targeted weight loss timelines (in months and days).

2. **Pakistani Routine Food Parser**:
   - Parses typed daily meals (e.g. *"1 Paratha, 1 fried egg, and chai"*) and estimates your starting calories using a preloaded Pakistani food database.

3. **Live Gemini AI Food Scanner**:
   - Save your Google Gemini API Key locally (stored securely in `localStorage`).
   - Upload any food photo (Breakfast, Lunch, or Dinner) for live portion analysis, ingredient listing, and calorie estimations directly from Gemini 1.5 Flash.
   - Graceful offline fallback simulator if no API key is provided.

4. **Portion-Controlled Meal Recommendations**:
   - Calorie-targeted meal options for Breakfast, Lunch, and Dinner (e.g. Daal Chawal, Roti Salan, Oats, Grilled Chicken).
   - Customized hydration and snack tips based on skin type (Dry, Oily, Sensitive, Normal).

5. **Animated Water & Calorie Tracker**:
   - Interactive water glass with a wave filling animation.
   - Daily calorie balance doughnut chart (Calories consumed vs. remaining budget).
   - Weekly line chart trend tracking progress against calorie limits.
   - Data persists automatically across page refreshes using browser `localStorage`.

---

## 🛠️ Tech Stack

- **Frontend**: HTML5, Vanilla JavaScript (ES6)
- **Styling**: CSS3 (Glassmorphism layout, radial gradient overlays, CSS variables, and keyframe animations)
- **Visualizations**: Chart.js (via CDN)
- **Icons**: Lucide Icons (via CDN)
- **AI Engine**: Google Gemini 1.5 Flash API

---

## 🚀 How to Run Locally

Since this is a client-side web application, there are no dependencies to install:
1. Clone this repository to your computer.
2. Double-click **index.html** to open the site directly in any modern browser (Chrome, Edge, Firefox, Safari).
3. (Optional) Go to the **AI Food Scanner** tab, input your Google Gemini API Key, click "Save Key", and upload your food photos to analyze them in real-time.
