# Bloom: Family Budget

**Bloom: Family Budget** is a comprehensive financial management application designed to empower families to master their finances. It combines intuitive budgeting tools with advanced AI integration to reduce mental load, optimize grocery spending, negotiate bills, and visualize long-term wealth accumulation.

![Bloom App Banner](./assets/images/adaptive-icon.png)

## Overview

Managing family finances involves more than just tracking expenses. Bloom addresses the cognitive burden of household management by integrating:
*   **AI-Powered Meal Planning:** Automates weekly meal plans and shopping lists based on budget and dietary preferences.
*   **Bill Analysis:** Identifies cost-saving opportunities through AI-driven bill negotiation scripts.
*   **Long-Term Projection:** Visualizes the compound impact of daily savings on future family wealth.

## Key Features

### Financial Dashboard
A centralized command center providing real-time visibility into:
*   Daily spending limits and tracking.
*   Real-time wallet balance and transaction history.
*   Daily financial insights and wellness tips.

### Meal Magic (AI Integration)
*   **Custom Meal Plans:** Generates weekly schedules tailored to family size, budget, and dietary needs (e.g., Vegetarian, Halal).
*   **Smart Shopping Lists:** Automatically aggregates ingredients into an organized checklist.
*   **AI Chef Assistant:** Interactive chat for recipe adjustments and cooking advice.

### Bill Busters & Home Projects
*   **Bill Negotiation:** Scans utility bills to detect potential savings and provides negotiation strategies.
*   **Renovation Planning:** sourced material recommendations for home projects (e.g., Lighting, Flooring) within user-defined budgets.

### Wealth Management
*   **Savings Calculator:** Projections of long-term wealth based on daily saving habits.
*   **Educational Resources:** Curated content on micro-investing and financial security.

## Technical Stack

This project leverages a modern mobile development stack ensuring performance and scalability:

*   **Framework:** Expo (React Native)
*   **Language:** TypeScript
*   **Styling:** NativeWind (TailwindCSS)
*   **Database ORM:** Drizzle ORM
*   **Database:** MySQL
*   **State Management:** React Query & Context API
*   **In-App Purchases:** RevenueCat
*   **AI Services:** OpenAI API
*   **Navigation:** Expo Router

## Getting Started

### Prerequisites

*   Node.js (v18+)
*   pnpm (Package Manager)
*   Expo Go (for mobile testing)

### Installation

1.  **Clone the repository**
    ```bash
    git clone https://github.com/IrrhammCode/Bloom-Family-Budget.git
    cd Bloom-family-budget
    ```

2.  **Install dependencies**
    ```bash
    pnpm install
    ```

3.  **Environment Configuration**
    Create a `.env` file in the root directory based on `.env.example`:
    ```bash
    cp .env.example .env
    ```
    Populate the following variables:
    *   `OPENAI_API_KEY`
    *   `EXPO_PUBLIC_RC_APPLE` (RevenueCat)
    *   `DATABASE_URL`

4.  **Database Migration**
    Push the schema to your database:
    ```bash
    pnpm db:push
    ```

### Running the Application

Start the development server:
```bash
pnpm dev
```
Use the Expo Go app to scan the QR code (Android) or use the Camera app (iOS) to launch the application.

## Project Structure

*   **/app**: Application routes and screens (Expo Router).
*   **/components**: Reusable UI components.
*   **/lib**: Utility functions, hooks, and context providers.
*   **/server**: Backend logic and API handlers.
*   **/drizzle**: Database schema and migration files.
*   **/assets**: Static assets (images, fonts).

## License

This project is proprietary and developed for the Bloom: Family Budget hackathon submission.
