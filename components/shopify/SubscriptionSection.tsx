"use client";

import { motion } from "framer-motion";
import React from "react";
import { useTheme } from "../ThemeProvider";

export default function SubscriptionSection() {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const items = [
    {
      title: "Strategic Growth Planning",
      desc: "Unify strategy, design, and execution to grow your Shopify store.",
      icon: "💡",
    },
    {
      title: "Clean & Scalable Code",
      desc: "Optimize and maintain high performance scalable Shopify code.",
      icon: "💻",
    },
    {
      title: "Continuous Optimization",
      desc: "Data-driven improvements to boost speed, SEO, and conversions.",
      icon: "📈",
    },
    {
      title: "Fast Support & Updates",
      desc: "Ongoing support and updates to ensure peak store performance.",
      icon: "🎧",
    },
  ];

  return (
    <div style={{ ...styles.section, background: isDark ? "#09090B" : "white", color: isDark ? "white" : "#1a2542" }}>
      <div style={styles.container}>
        
        <motion.h1
          initial={{ opacity: 0, y: -80 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ margin: "-100px" }}
          style={{ ...styles.heading, color: isDark ? "#e5e5e5" : "#1a2542" }}
        >
          Store Under Subscription
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: -40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          style={{ ...styles.description, color: isDark ? "#cfcfcf" : "#475569" }}
        >
          A subscription-based model for ongoing Shopify improvement and growth.
          We help high-volume brands scale toward multi-crore revenue milestones
          with performance-first development and data-driven optimization.
        </motion.p>

        <div style={styles.grid}>
          {items.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 120 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              style={{ 
                ...styles.card, 
                background: isDark ? "#1C1C1E" : "white", 
                color: isDark ? "#e5e5e5" : "#222",
                border: isDark ? "1px solid rgba(255,255,255,0.05)" : "none",
                boxShadow: isDark ? "0 15px 40px rgba(0,0,0,0.4)" : "0 15px 40px rgba(0,0,0,0.1)"
              }}
            >
              <div style={styles.icon}>{item.icon}</div>
              <h3 style={{ ...styles.cardTitle, color: isDark ? "#e5e5e5" : "#222" }}>{item.title}</h3>
              <p style={{ ...styles.cardDesc, color: isDark ? "#a1a1aa" : "#555" }}>{item.desc}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          style={styles.buttonWrap}
        >
          <button style={styles.button}>SCHEDULE A CALL →</button>
        </motion.div>

      </div>
    </div>
  );
}

const styles: { [key: string]: React.CSSProperties } = {

  section: {
    background: "#0b0b0b",
    padding: "120px 20px",
    color: "white",
    fontFamily: "Arial",
  },

  container: {
    maxWidth: "1100px",
    margin: "0 auto",
    textAlign: "center",
  },

  heading: {
    fontSize: "48px",
    marginBottom: "20px",
  },

  description: {
    maxWidth: "750px",
    margin: "0 auto 70px auto",
    lineHeight: "1.7",
    color: "#cfcfcf",
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(2,1fr)",
    gap: "30px",
    marginBottom: "60px",
  },

  card: {
    background: "white",
    color: "#222",
    padding: "30px",
    borderRadius: "14px",
    textAlign: "left",
    boxShadow: "0 15px 40px rgba(0,0,0,0.25)",
  },

  icon: {
    fontSize: "32px",
    marginBottom: "15px",
  },

  cardTitle: {
    fontSize: "20px",
    marginBottom: "10px",
  },

  cardDesc: {
    color: "#555",
    lineHeight: "1.6",
  },

  buttonWrap: {
    marginTop: "10px",
  },

  button: {
    background: "linear-gradient(90deg,#3b82f6,#2563eb)",
    border: "none",
    padding: "16px 40px",
    color: "white",
    fontSize: "18px",
    borderRadius: "40px",
    cursor: "pointer",
  },

};