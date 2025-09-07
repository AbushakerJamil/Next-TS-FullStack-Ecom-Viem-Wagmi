* A 100% client-side UI for the Full-Stack TS-SmartContract-Projects contract.

Full-Stack TS-SmartContract-Projects
Welcome to the Full-Stack TypeScript Smart Contract Projects repository! This project is a comprehensive setup for building decentralized applications (dApps) using TypeScript, Next.js, and various libraries for smart contract interactions.
Overview
This project integrates a modern frontend with smart contract functionality, utilizing Next.js for the framework, TypeScript for type safety, and additional libraries for enhanced development experience and UI.
1. Components Used

Next.js: A React framework for server-side rendering and static site generation, providing a robust structure for the application.

* TypeScript: Adds static types to JavaScript, improving developer experience and code quality.
 1. RainbowKit: A React library for connecting wallets, enhancing user interaction with blockchain networks.
 2. Wagmi: A collection of React Hooks for Ethereum, simplifying interactions with the Ethereum blockchain.
 3. @tanstack/react-query: Manages server state and caching, ensuring efficient data fetching and synchronization.
 4. @tailwindcss: A utility-first CSS framework for rapid UI development and responsive design.
 5. Header: A custom component for the application header, providing navigation and branding.
 6. InputField: A reusable input component for form handling and user input.
 7. AirDropFrom: A component for managing airdrop-related functionalities.
 8. Providers: A wrapper component that integrates Wagmi, RainbowKit, and QueryClientProvider for global state  .management.

-Installation-

2. Clone the repository:git clone https://github.com/AbushakerJamil/Next-TS-FullStack-Ecom-Viem-Wagmi.git


3. Navigate to the project directory:cd full-stack-ts-smartcontract-projects


4. Install dependencies:npm install


5. Run the development server:npm run dev



-Scripts-

dev: Starts the development server with next dev --turbo.
build: Builds the application for production with next build --turbo.
start: Starts the production server with next start.

Dependencies

- @rainbow-me/rainbowkit: ^2.2.4
- @tanstack/react-query: ^5.86.0
- next: ^15.5.2
- react: ^19.1.6
- react-dom: ^19.1.6
- wagmi: ^2.37.3

Dev Dependencies

- @tailwindcss/postcss: ^4.0
- @types/node: ^20
- @types/react: ^19
- @types/react-dom: ^19
- tailwindcss: ^4.0
- typescript: ^5

Configuration

RainbowKit Configuration: Defined in rainbowKitConfig.ts for wallet connectivity.
Wagmi Configuration: Set up in wagmi.config.ts for Ethereum interactions.
Environment Variables: Managed via .env.local for secure configuration.

- Contributing - 
Feel free to fork this repository, make improvements, and submit pull requests. Ensure you follow the project's coding standards and include tests where applicable.

License
This project is licensed under the MIT License - see the LICENSE.md file for details.