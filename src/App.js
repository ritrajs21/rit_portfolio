import React from "react";
import { motion } from "framer-motion";

export default function App() {
    return ( <
        div style = {
            { background: "#0f172a", color: "white", minHeight: "100vh", fontFamily: "Arial" } } >

        <
        nav style = {
            { display: "flex", justifyContent: "space-between", padding: "20px" } } >
        <
        h2 > Rit Raj < /h2> <
        div >
        <
        a href = "#about"
        style = {
            { marginRight: "15px", color: "#aaa" } } > About < /a> <
        a href = "#projects"
        style = {
            { marginRight: "15px", color: "#aaa" } } > Projects < /a> <
        a href = "#contact"
        style = {
            { color: "#aaa" } } > Contact < /a> <
        /div> <
        /nav>

        <
        section style = {
            { display: "flex", alignItems: "center", justifyContent: "space-around", padding: "40px", flexWrap: "wrap" } } >

        <
        div >
        <
        motion.h1 initial = {
            { opacity: 0, y: 20 } }
        animate = {
            { opacity: 1, y: 0 } } >
        Hi, I 'm Rit Raj <
        /motion.h1> <
        p style = {
            { color: "#aaa" } } > I build practical and clean software. < /p> <
        /div>

        <
        img src = "/profile.jpg"
        alt = "profile"
        style = {
            { width: "200px", borderRadius: "50%", boxShadow: "0 0 20px rgba(255,255,255,0.2)" } }
        />

        <
        /section>

        <
        section id = "projects"
        style = {
            { padding: "40px" } } >
        <
        h3 > Projects < /h3> <
        ul >
        <
        li > Chat Application(Node.js, Socket.io) < /li> <
        li > Hospital Management System < /li> <
        li > Habit Tracker < /li> <
        /ul> <
        /section>

        <
        section id = "contact"
        style = {
            { padding: "40px" } } >
        <
        h3 > Contact < /h3> <
        p > Email: ritrajsingh1234 @gmail.com < /p> <
        /section>

        <
        /div>
    );
}