"use client";

import { motion } from "framer-motion";
import React from "react";
import { useTheme } from "../ThemeProvider";

export default function ShopifyComparison() {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  const rows = [
    {
      feature: "Strategic Store Planning",
      ours: "We plan store architecture before development",
      others: "Start development without strategy",
    },
    {
      feature: "Custom UX/UI Design",
      ours: "Conversion-focused custom design",
      others: "Generic Shopify templates",
    },
    {
      feature: "Clean Development",
      ours: "Optimized, scalable Shopify code",
      others: "Messy or bloated code",
    },
    {
      feature: "Performance Optimization",
      ours: "Fast loading with speed optimization",
      others: "Slow loading stores",
    },
    {
      feature: "Mobile Optimization",
      ours: "Mobile-first responsive design",
      others: "Poor mobile experience",
    },
    {
      feature: "Testing Before Launch",
      ours: "Full testing before store launch",
      others: "Minimal or no testing",
    },
  ];

  return (
    <div style={{ ...styles.section, background: isDark ? "#09090B" : "#F8FAFC" }}>
      <div style={styles.container}>

        <motion.h2
          initial={{ opacity: 0, y: -60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          style={{ ...styles.heading, color: isDark ? "#e5e5e5" : "#1a2542" }}
        >
          Our Shopify Development Process vs Others
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 120 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ margin: "-100px" }}
          style={{ ...styles.whiteBox, background: isDark ? "#1C1C1E" : "white", border: isDark ? "1px solid rgba(255,255,255,0.05)" : "none" }}
        >

          <table style={styles.table}>
            <thead>
              <tr>
                <th style={styles.th}></th>
                <th style={styles.thGreen}>Our Process</th>
                <th style={{ ...styles.th, color: isDark ? "#a1a1aa" : "#333" }}>Others</th>
              </tr>
            </thead>

            <tbody>
              {rows.map((row, index) => (
                <motion.tr
                  key={index}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <td style={{ ...styles.feature, color: isDark ? "#e5e5e5" : "#222", borderBottom: isDark ? "1px solid rgba(255,255,255,0.05)" : "1px solid #f1f1f1" }}>{row.feature}</td>

                  <td style={{ ...styles.ours, color: isDark ? "#ccc" : "#444", borderBottom: isDark ? "1px solid rgba(255,255,255,0.05)" : "1px solid #f1f1f1" }}>
                    <span style={styles.check}>✔</span>
                    {row.ours}
                  </td>

                  <td style={{ ...styles.others, color: isDark ? "#888" : "#444", borderBottom: isDark ? "1px solid rgba(255,255,255,0.05)" : "1px solid #f1f1f1" }}>
                    <span style={styles.cross}>✖</span>
                    {row.others}
                  </td>

                </motion.tr>
              ))}
            </tbody>
          </table>

        </motion.div>

      </div>
    </div>
  );
}

const styles: { [key: string]: React.CSSProperties } = {

  section: {
    background: "#0b0b0b",
    padding: "120px 20px",
    fontFamily: "Arial, sans-serif",
  },

  container: {
    maxWidth: "1100px",
    margin: "0 auto",
  },

  heading: {
    textAlign: "center",
    color: "white",
    fontSize: "40px",
    marginBottom: "50px",
  },

  whiteBox: {
    background: "white",
    borderRadius: "12px",
    padding: "30px",
    boxShadow: "0 20px 60px rgba(0,0,0,0.25)",
  },

  table: {
    width: "100%",
    borderCollapse: "collapse",
  },

  th: {
    textAlign: "left",
    padding: "18px",
    borderBottom: "1px solid #eee",
    color: "#333",
  },

  thGreen: {
    textAlign: "left",
    padding: "18px",
    borderBottom: "1px solid #eee",
    color: "#22c55e",
  },

  feature: {
    padding: "18px",
    borderBottom: "1px solid #f1f1f1",
    fontWeight: "600",
    color: "#222",
  },

  ours: {
    padding: "18px",
    borderBottom: "1px solid #f1f1f1",
    color: "#444",
  },

  others: {
    padding: "18px",
    borderBottom: "1px solid #f1f1f1",
    color: "#444",
  },

  check: {
    color: "#22c55e",
    marginRight: "8px",
    fontWeight: "bold",
  },

  cross: {
    color: "#ef4444",
    marginRight: "8px",
    fontWeight: "bold",
  },
};