# GLM | Gas Town Workspace

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![React](https://img.shields.io/badge/React-19-blue)
![Gemini](https://img.shields.io/badge/AI-Gemini-orange)

**Gas Town** is a conceptual workspace manager built for the era of agentic AI. It reimagines the developer environment not as a text editor, but as a command center for coordinating synthetic intelligence.

> "The machine does not know it is coding. It only knows it is completing the pattern. It is your job to ensure the pattern makes sense."

## 🌟 Concept

In the not-so-distant future, code is not written by hand—it is extracted. Massive compute clusters burn "Gas" (tokens) to refine raw logic into executable applications.

You are the overseer of **Sector 7G** (Gas Town). Your workforce consists of ephemeral AI agents. Your tool is the **GLM (Gas Language Model)**, the bridge between your intent and their execution.

## 🚀 Features

*   **Command Console (Chat)**: Direct neural link to the GLM swarm. Supports unique **Agent Moods** (Stoic, Happy, Angry, Depressed, Funny) that alter the personality and output style of the AI.
*   **UI Fabrication**: Generates production-ready HTML components styled with Tailwind CSS.
*   **Blueprint Proto**: Creates low-fidelity wireframes for structural planning.
*   **Asset Synthesis**: Integrated diffusion model support for generating visual assets and textures.
*   **Immersive Interface**:
    *   Sci-fi Industrial aesthetic.
    *   Reactive audio feedback.
    *   Simulated status terminals and git-activity tickers.
    *   Particle backgrounds and dynamic theming (Yellow, Cyan, Amber, Green, White).
*   **State Persistence**: LocalStorage-backed history to persist experiments across sessions.

## 🛠️ Tech Stack

*   **Frontend**: React 19, TypeScript
*   **Styling**: Tailwind CSS
*   **AI Provider**: Google GenAI SDK (`@google/genai`)
*   **Icons**: Lucide React
*   **Utilities**: React Image Crop

## 📦 Installation

1.  **Clone the repository**
    ```bash
    git clone https://github.com/yourusername/gas-town.git
    cd gas-town
    ```

2.  **Install dependencies**
    ```bash
    npm install
    ```

3.  **Environment Configuration**
    Create a `.env` file in the root directory. You must provide your Google Gemini API key here.
    
    *Note: Ensure your bundler is configured to expose this variable to the client, or use a backend proxy.*

    ```env
    API_KEY=your_google_gemini_api_key_here
    ```

4.  **Run the application**
    ```bash
    npm start
    # or
    npm run dev
    ```

## 🎮 Usage Guide

### 1. The Input Bar
Located at the bottom of the screen. This is your primary interface.
*   **Upload**: Attach reference images for multimodal prompts.
*   **Mode Switch**: Toggle between UI, Wireframe, Image, and Chat modes.
*   **Mood (Chat only)**: Select the emotional state of the agent to influence the tone of the response.

### 2. The Canvas
The central area where generated artifacts appear.
*   **Preview/Code**: Toggle between rendering HTML and viewing the source code.
*   **Crop**: Available in Image mode to edit generated assets.
*   **Re-run**: Quickly regenerate the output with the same prompt.

### 3. History & Settings
*   **Right Panel**: Access the experiment history to revert to previous states.
*   **Menu**: Access documentation, strategic goals, and about info.
*   **Theme**: Click the palette icon in the header to change the workspace accent color.

## ⚠️ Important Note on API Keys

This project uses `process.env.API_KEY`. 
*   **For Local Dev**: It reads from your environment files.
*   **For Production**: Do not embed your API key in the frontend build if the site is public. It is recommended to set up a backend proxy to handle API requests securely.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1.  Fork the project
2.  Create your feature branch (`git checkout -b feature/AmazingFeature`)
3.  Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4.  Push to the branch (`git push origin feature/AmazingFeature`)
5.  Open a Pull Request

## 📄 License

Distributed under the MIT License. See `LICENSE` for more information.