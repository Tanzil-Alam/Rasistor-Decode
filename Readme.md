# 4-Band Resistor Color Code Decoder

This project is a simple, interactive web-based tool designed to help electronics students, hobbyists, and beginners quickly decode the resistance value of standard 4-band through-hole resistors. It features a live visual resistor preview, instant color band selection, a decoding animation, and exact tolerance range calculations for ±5% (Gold) and ±10% (Silver) bands.

# Features

 1. **Live Visual Resistor Preview:** Displays a large, realistic 4-band resistor at the top of the page that updates its colors immediately when you change a band.
 2. **Simple Color Band Selectors:** Dedicated, easy-to-use controls for Band 1 (1st Digit), Band 2 (2nd Digit), Band 3 (Multiplier), and Band 4 (Tolerance).
 3. **Interactive Decode Animation:** Pressing the Decode button triggers a short scanning/decoding animation before locking in the final resistance value.
 4. **Automatic Unit Formatting:** Automatically converts raw ohm values into readable units such as Ohms (Ω), Kilo-ohms (kΩ), and Mega-ohms (MΩ).
 5. **Tolerance Range Calculation:** Clearly shows both the Minimum (down) and Maximum (up) possible resistance values based on the selected ±5% or ±10% tolerance band.
 6. **Pre-Loaded Default Resistor:** Starts with a common standard resistor (Yellow–Violet–Red–Gold, 4.7 kΩ ±5%) so users can see how it works right away.
 7. **Zero Dependencies:** Built completely with pure, vanilla HTML, CSS, and JavaScript in a single self-contained file—no frameworks or libraries needed.
 8. **Responsive Layout:** Cleanly adjusts to fit desktop monitors, tablets, and mobile screens.
 9. **Lightweight & Fast:** Opens instantly in any modern web browser without requiring an internet connection or build step.
10. **Beginner-Friendly Code:** Structured with straightforward, readable code that is easy to understand, tweak, and learn from.

# Setup

1. **Download the project:**
   * Click the green **Code** button on the GitHub repository and select **Download ZIP**, or clone it using Git:

     ```bash
     git clone https://github.com/YOUR-USERNAME/YOUR-REPO-NAME.git
     ```
2. **Run locally:**
   * Navigate into the project folder and double-click `resistor_decoder.html` (or `index.html`) to open it directly in your browser.
3. **Update the project:**
   * If you cloned it with Git, pull the latest changes anytime with:

     ```bash
     git pull origin main
     ```
   * To customize it, simply open the HTML file in any text editor (like VS Code or Notepad), make your edits, save, and refresh your browser.

# My Idea

I wanted to build a straightforward, distraction-free resistor calculator that actually looks like a real component on a workbench. As a beginner in electronics, looking up color code charts over and over can be slow and confusing. My idea was to make a single page where you can match the colors you see on a real resistor, hit **Decode**, and immediately get both the exact value and the acceptable ±5% or ±10% range.

# AI Usage

A little in js, its like no Ai use. You can check my code and UI, and make sure its me.

# Struggles

The hardest part of this project was getting the resistor visual and color-to-value math to stay perfectly in sync—especially making sure the multiplier band handled large numbers (like kΩ and MΩ) cleanly without weird rounding decimals, and keeping the gold/silver tolerance colors looking distinct from yellow and grey.

# Demo

https://tanzil-alam.github.io/Rasistor-Decode/

# Image

<img width="1920" height="1080" alt="image" src="https://github.com/user-attachments/assets/4e01afb5-b926-449a-9f5f-0736b3a3e774" />


# Thank you

Thank you so much for taking the time to review my project! I hope this tool helps make reading resistor color codes a little faster and easier. Have a great day, and see you in the next project! Bye!
