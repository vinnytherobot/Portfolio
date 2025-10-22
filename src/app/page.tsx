"use client"

import { Hero } from "@/components/Hero";
import { Navigation } from "@/components/Navigation";
import { About } from "@/components/About"
import { Skills } from "@/components/Skills";
import { Projects } from "@/components/Projects";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";


export default function Home(){
    return (
        <div className="min-h-screen">
            {/* Navigation Menu Component*/}
            <Navigation />
            {/* Hero */}
            <Hero />
            {/* About me */}
            <About />
            {/* Skills */}
            <Skills />
            {/* Projects */}
            <Projects />
            {/* Contact */}
            <Contact />
            {/* Footer */}
            <Footer />
        </div>
    )
}
