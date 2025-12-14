# LeaderSim AI - Leadership Decision Simulator

LeaderSim AI is an advanced leadership training simulation that places you in high-stakes decision-making scenarios. Consult with a council of AI agents possessing diverse moral alignments, make critical choices, and receive impartial judgment on your leadership style and the consequences of your actions.

![LeaderSim AI Welcome Screen](./screenshoot/welcome.png)

## Features

- **Real-World Scenarios**: Choose from historical, business, and team management dilemmas.
- **AI Advisor Council**: automated agents with distinct personalities and alignments (Lawful Good to Chaotic Evil) provide unique perspectives.
- **Impartial AI Judge**: Evaluates decisions based on fiscal responsibility, ethical compliance, public perception, and leadership style.
- **Dynamic Consequences**: See the immediate, short-term, and long-term impacts of your choices.
- **Configurable Settings**: Adjust difficulty, agent count, and connect to any OpenAI-compatible API.

## Design

The application features a premium "Glassmorphism" dark UI design with:
- Modern typography (Inter font)
- Smooth animations and transitions
- Interactive data visualizations
- Responsive layout

![LeaderSim AI Settings](./screenshoot/settings.png)

## Simulation Flow

Experience the complete decision-making lifecycle:

### 1. Advisor Council
Consult with your diverse panel of AI agents.
![Advisor Council](./screenshoot/1-advisor-council.png)

### 2. Decision Making
 Weigh options and formulate your strategy.
![Decision Making](./screenshoot/2-decision-making.png)

### 3. Judging
The impartial AI Judge evaluates your choice.
![Judging](./screenshoot/3-judging.png)

### 4. Judgment Result
View comprehensive feedback and consequences.
![Judgment Result](./screenshoot/4-judgment-result.png)

## Tech Stack

- **Frontend**: Vite + TypeScript (Vanilla)
- **Styling**: Tailwind CSS
- **Icons**: Material Symbols
- **AI Integration**: OpenAI-compatible API Integration (works with OpenAI, OpenRouter, local models, etc.)

## Installation & Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/bayuaji13/leader-trainer.git
   cd leader-trainer
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```

4. **Configure the App**
   - Open the app in your browser (usually `http://localhost:5173`)
   - Go to **Settings**
   - Enter your API Key (stored locally in your browser)
   - Configure agent count and difficulty

## License

MIT License - see the [LICENSE](LICENSE) file for details.

**Mandatory Attribution**: You must credit **bayuaji13** or **bayu.xiii@gmail.com** in any redistribution or derivative work.
