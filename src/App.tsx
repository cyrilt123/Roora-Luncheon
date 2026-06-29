/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import OurStory from "./components/OurStory";
import TraditionalRites from "./components/TraditionalRites";
import EventDetails from "./components/EventDetails";
import RsvpAndRegistry from "./components/RsvpAndRegistry";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="relative min-h-screen bg-background text-on-background selection:bg-primary-container selection:text-on-primary-container overflow-x-hidden">
      {/* Background traditional mudcloth watermark overlay */}
      <div className="fixed inset-0 pattern-overlay pointer-events-none z-[-1]" id="watermark-overlay" />

      {/* Navigation */}
      <Navbar />

      {/* Main Sections */}
      <main id="main-content">
        <Hero />
        <OurStory />
        <TraditionalRites />
        <EventDetails />
        <RsvpAndRegistry />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}

