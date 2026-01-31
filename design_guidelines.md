# IMPOSTOR - Design Guidelines

## 1. Brand Identity

**Purpose**: A social party game where players pass a single phone to uncover the impostor who doesn't know the secret word.

**Aesthetic Direction**: Bold/striking with mystery elements
- High contrast for easy readability when passing phone
- Dramatic reveals with suspenseful moments
- Playful spy/detective theme without being childish
- Sharp, confident typography
- Red accents for danger/impostor moments

**Memorable Element**: The dramatic role reveal screens with large, unmissable text that creates genuine surprise and tension.

## 2. Navigation Architecture

**Root Navigation**: Stack-Only (linear flow by game state)

**Screen Flow**:
1. Home → 2. Choose Category → 3. Choose Mode → 4. Add Players → 5. Assign Roles (system) → 6. Reveal Role (per player) → 7. Question Round → 8. Voting Round (per player) → 9. Reveal Results → 10. [Optional] Impostor Final Guess → 11. Round Summary → back to Home or repeat

**Critical Principle**: Never allow players to navigate backward during active gameplay to prevent cheating.

## 3. Screen-by-Screen Specifications

### HOME
- **Layout**: Full-screen centered content, no header
- **Safe Area**: Top inset.top + 60px, bottom inset.bottom + 60px
- **Components**:
  - Large "IMPOSTOR" logo (custom wordmark, top third)
  - Primary button "Começar Jogo" (red, bold)
  - Two secondary buttons below: "Ranking", "Configurações"
- **Background**: Dark gradient (top to bottom)

### CHOOSE CATEGORY
- **Header**: Custom transparent header, title "Escolha a Categoria", back button left
- **Layout**: Scrollable grid (2 columns)
- **Safe Area**: Top headerHeight + 20px, bottom inset.bottom + 80px
- **Components**:
  - 6 category cards (tappable, highlight on select)
  - Each card: icon + category name
  - Fixed bottom button "Continuar" (appears only when category selected)
- **Floating Button**: Bottom safe area with shadow

### CHOOSE MODE
- **Header**: Transparent, title "Modo de Jogo", back button
- **Layout**: Scrollable content
- **Safe Area**: Top headerHeight + 20px, bottom inset.bottom + 80px
- **Components**:
  - 2 large radio cards: "Modo Clássico", "Múltiplos Impostores"
  - Each card: title + description text
  - Fixed bottom button "Continuar"

### ADD PLAYERS
- **Header**: Transparent, title "Adicionar Jogadores", back button
- **Layout**: Scrollable form
- **Safe Area**: Top headerHeight + 20px, bottom inset.bottom + 20px
- **Components**:
  - Text input field "Nome do Jogador"
  - "Adicionar" button (inline with input)
  - Scrollable list of added players (with remove icon)
  - Player count indicator "(X jogadores adicionados)"
  - Bottom button "Iniciar Partida" (disabled until ≥4 players)

### REVEAL ROLE (Pass Phone Screen)
- **Layout**: Full-screen centered, no header, no back button
- **Safe Area**: Entire screen (centered content)
- **Components**:
  - Phase 1: Large text "Passe o celular para [Nome]" + tap anywhere prompt
  - Phase 2a (Normal): SECRET WORD in huge bold text + "Não revele a palavra"
  - Phase 2b (Impostor): "VOCÊ É O IMPOSTOR" in red, dramatic
  - Bottom button "Entendi"
- **Interaction**: Tap anywhere to reveal role, then show "Entendi" button

### QUESTION ROUND
- **Header**: Transparent, title "Rodada de Perguntas", no back
- **Layout**: Scrollable centered content
- **Safe Area**: Top headerHeight + 40px, bottom inset.bottom + 80px
- **Components**:
  - Turn indicator: "Agora é a vez de [Nome]"
  - Question card (centered, elevated)
  - Progress indicator (Rodada X de Y)
  - Fixed bottom button "Próximo"

### VOTING ROUND (Per Player)
- **Layout**: Full-screen, no header
- **Safe Area**: Top inset.top + 40px, bottom inset.bottom + 80px
- **Components**:
  - Pass phone prompt: "Passe o celular para [Nome] votar"
  - After tap: List of player names (exclude self, radio select)
  - Bottom button "Confirmar Voto"

### REVEAL RESULTS
- **Layout**: Full-screen centered, no header
- **Safe Area**: Centered content
- **Components**:
  - "Revelando..." animation
  - Most voted player(s) highlighted
  - Impostor reveal (dramatic red banner if discovered)
  - Bottom button "Continuar"

### IMPOSTOR FINAL GUESS
- **Layout**: Scrollable content, no header
- **Safe Area**: Top inset.top + 40px, bottom inset.bottom + 80px
- **Components**:
  - Title "Última Chance do Impostor!"
  - Impostor name
  - 5 word option buttons (grid or list)
  - Auto-advance after selection

### ROUND SUMMARY
- **Header**: Custom, title "Fim da Rodada", no back
- **Layout**: Scrollable list
- **Safe Area**: Top headerHeight + 20px, bottom inset.bottom + 80px
- **Components**:
  - Scoreboard (player name, round points, total points)
  - Ranking visual indicator (1st, 2nd, 3rd badges)
  - Two bottom buttons: "Próxima Rodada", "Encerrar Jogo"

## 4. Color Palette

**Primary**: #E63946 (impostor red - bold, attention-grabbing)  
**Background**: #1D1D1F (near-black)  
**Surface**: #2C2C2E (dark elevated cards)  
**Surface Variant**: #3A3A3C (selected states)  
**Text Primary**: #FFFFFF  
**Text Secondary**: #A1A1A6  
**Success**: #34C759  
**Warning**: #FF9500  
**Accent**: #FFD60A (highlight/winner moments)

## 5. Typography

**Font**: Montserrat (Google Font) - bold, confident, party-ready  
**Type Scale**:
- Hero (role reveals): 48px Bold
- Title: 28px Bold
- Headline: 22px SemiBold
- Body: 17px Regular
- Caption: 14px Regular

**Fallback**: System Bold/Regular if Montserrat unavailable

## 6. Assets to Generate

**icon.png**  
Description: Stylized spy/detective silhouette with question mark, red and black  
Where used: App icon on device home screen

**splash-icon.png**  
Description: "IMPOSTOR" wordmark with detective hat icon above  
Where used: Splash screen during launch

**home-logo.png**  
Description: Full "IMPOSTOR" logotype, bold letters with red accent  
Where used: Home screen hero

**empty-ranking.png**  
Description: Trophy with question mark, minimalist line art  
Where used: Empty state on Ranking screen

**impostor-reveal.png**  
Description: Spy mask icon, dramatic red silhouette  
Where used: Impostor role reveal screen background

**word-reveal.png**  
Description: Closed envelope opening with sparkle  
Where used: Normal player role reveal screen

**voting-icon.png**  
Description: Pointing finger icon, simple line art  
Where used: Voting round header

**winner-confetti.png**  
Description: Confetti burst, colorful particles  
Where used: Round summary screen for top scorer