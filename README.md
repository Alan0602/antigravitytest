# 🌌 Anti-Gravity Goggles - Vibe Coding

> "Vision is no longer bound by physics."

This project is a high-performance scrollytelling experience built using **Next.js 14**, **Tailwind CSS**, and **Framer Motion**. It features a 210-frame cinematic scroll sequence created with AI generation tools.

---

## 🚀 How I Made This With Vibe Coding

This entire experience was built using the **Vibe Coding** workflow. Here is the exact recipe to recreate this magic:

### 🛠️ The Stack
-   **IDE**: AntiGravity
-   **AI Models**: Google Gemini, Veo, ImageFX
-   **Framework**: Next.js 14 + Tailwind

### ⚡ Step-by-Step Workflow

#### 1. Setup
*   **Install AntiGravity IDE**: The workspace where the magic happens.

#### 2. Concept & Assets (The "Vibe")
*   **Prompt Gemini**: Asked Google Gemini to "Generate a cinematic background image for a futuristic sci-fi product."
*   **Motion with Whisk (ImageFX)**: Uploaded the static background to particular image tools to generate 2 slightly different "moving" variations.
*   **Cinematic Video with Veo**: Uploaded those images to **Google Veo** (Quality Model 3) to generate a seamless video sequence (Frame 0).
*   **Upscale**: Downloaded the result in crisp **1080p**.

#### 3. Processing
*   **Convert to Sequence**: Uploaded the video to [EZGIF](https://ezgif.com) > Video to JPG converter.
*   **Extract Frames**: Converted specifically at **30 frames per second** to get that buttery smooth scroll feel.
*   **Pack it Up**: Downloaded the sequence as a `.zip` file.

#### 4. The Build
*   **Prompt the Agent**: Dragged the `.zip` file of images into AntiGravity with this prompt:
    > "Build a scrollytelling site where these images animate as I scroll. Make it look Awwwards-winning."
*   **Result**: The website is ready. 🚀

---

## 📦 Project Structure

```bash
├── app/                  # Next.js App Router
├── components/           # React Components
│   ├── AntiGravityCanvas # Sticky scroll logic
│   ├── HeroScrollyTelling# Hero narrative wrapper
│   ├── Experience        # Tilt-effect section
│   └── ...
├── public/sequence/      # The 210-frame image sequence
└── ...
```

## 🔧 Run Locally

1.  **Install dependencies**:
    ```bash
    npm install
    ```

2.  **Start the vibe**:
    ```bash
    npm run dev
    ```

3.  Open `http://localhost:3000`.

---

<p align="start">
  <small>Hosted Link<a href="https://www.skool.com/creatorkore/classroom/fc8145b7?md=3e94644ce93c437da9795f5f41d2f4da">Antigravity</a></small>
</p>

<p align="center">
  <small>Reference Prompt inspired by <a href="https://www.skool.com/creatorkore/classroom/fc8145b7?md=3e94644ce93c437da9795f5f41d2f4da">CreatorKore</a></small>
</p>
