import { Band } from "./components/Band";
import { Closing } from "./components/Closing";
import { Differentiators } from "./components/Differentiators";
import { Footer } from "./components/Footer";
import { Hero } from "./components/Hero";
import { Nav } from "./components/Nav";
import { QuickStart } from "./components/QuickStart";
import { Requirements } from "./components/Requirements";
import { Story } from "./components/Story";
import { TrustStrip } from "./components/TrustStrip";
import { Workflow } from "./components/Workflow";

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">
        跳到主内容
      </a>

      <Nav />

      <main id="main">
        <Hero />
        <TrustStrip />
        <Story />
        <Band />
        <Workflow />
        <Requirements />
        <QuickStart />
        <Differentiators />
        <Closing />
      </main>

      <Footer />
    </>
  );
}
