This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, install the dependencies:

```bash
npm install
```

Then, run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the application in action.

---

## Technical Write-Up

### Approach
My goal was to design a robust, scalable, and visually engaging user experience. I structured the application using a modular architecture where the logic is decoupled from the UI via a central custom hook (`useWorkspace`). This allowed me to split the view into focused, testable components (e.g., `CategoryTabs`, `ProductCard`, `WorkspacePreview`, `CheckoutPanel`) while maintaining predictable state behavior across the application. I prioritized immediate visual feedback and responsive design to ensure a seamless experience on all devices.

### Tech Choices
* **Next.js (React):** Chosen for its excellent out-of-the-box configuration, built-in optimization (like `next/image`), and powerful component architecture.
* **Tailwind CSS:** Provided an highly efficient, utility-first approach to styling, enabling me to build a responsive and modern design system without relying on heavy external UI frameworks.
* **Framer Motion:** Central to the user experience. By implementing layout transitions and micro-interactions, I elevated the application to feel premium and highly responsive to user inputs.
* **Lucide React:** Selected for its clean, consistent, and lightweight SVG icons that integrate flawlessly with Tailwind CSS.

### What I'd Improve With More Time
* **Backend Integration:** Replace the static dummy data (`src/data/products.ts`) with a robust backend service (e.g., Supabase or a custom Node/Express API) to manage dynamic inventory, pricing, and live availability.
* **Advanced 3D Preview:** Instead of overlaying 2D images, I would integrate **Three.js** (via React Three Fiber) to allow users to fully rotate and interact with a 3D model of their custom workspace.
* **Comprehensive Testing:** Implement a rigorous testing suite using **Jest** for unit testing custom hooks/components, and **Cypress** or **Playwright** for end-to-end (E2E) testing of the checkout flow.
* **Accessibility (a11y) Polish:** Enhance keyboard navigation, ARIA attributes, and screen-recorder support to ensure the application is universally accessible to all people.
* **State Persistence:** Leverage `localStorage` or session cookies so users don't lose their configured workspace if they accidentally refresh the browser.
