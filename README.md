# SafeNet: AI-Powered Public Wi-Fi Threat Detector

> **An Intelligent Cybersecurity Platform for Real-Time Public Wi-Fi Risk Assessment and Threat Analysis**

---

# Abstract

Public Wi-Fi networks have become an essential part of everyday life, providing internet access in locations such as airports, railway stations, hotels, shopping malls, educational institutions, and cafes. However, these networks often lack sufficient security mechanisms, making users vulnerable to cyberattacks including Man-in-the-Middle (MITM) attacks, Rogue Access Points, Evil Twin attacks, packet sniffing, session hijacking, and credential theft.

SafeNet is a full-stack cybersecurity application developed to assist users in identifying potentially unsafe wireless networks before establishing a connection. The system scans nearby Wi-Fi networks, gathers essential security parameters, performs intelligent threat analysis, and calculates a risk score that represents the security posture of each detected network. The analyzed information is presented through an interactive dashboard containing statistical visualizations, historical scan data, and actionable security recommendations.

The project demonstrates the practical application of cybersecurity principles, intelligent analytics, and modern web technologies to improve wireless network awareness and promote safer internet usage.

---

# Introduction

The rapid growth of wireless communication has significantly increased the dependence on public Wi-Fi networks. Although these networks offer convenience, they also expose users to numerous security threats due to weak encryption, improper authentication mechanisms, and malicious access points created by attackers.

Most existing operating systems simply display network names and signal strengths without providing any meaningful indication of the associated security risks. Consequently, users often connect to insecure networks without understanding the potential consequences.

SafeNet addresses this challenge by introducing an AI-assisted Public Wi-Fi Threat Detection System capable of analyzing multiple security indicators and presenting users with an easy-to-understand assessment of network safety.

---

# Problem Statement

Users frequently connect to public wireless networks without verifying their security, resulting in increased exposure to cyber threats. Existing Wi-Fi interfaces provide only limited information such as signal strength and encryption type, which is insufficient for making informed security decisions.

There is a need for an intelligent system capable of automatically evaluating wireless networks, identifying potential risks, and presenting cybersecurity insights through a user-friendly interface.

---

# Objectives

The primary objectives of SafeNet are:

- Detect nearby wireless access points.
- Collect relevant network security information.
- Evaluate the security posture of each detected network.
- Generate an intelligent threat score.
- Classify networks based on risk level.
- Visualize security analytics through an interactive dashboard.
- Maintain historical scan records for future analysis.
- Increase public awareness regarding wireless security.

---

# System Overview

SafeNet follows a modular architecture consisting of three major components:

## 1. Wi-Fi Scanning Module

This module communicates with operating system utilities to discover nearby wireless networks.

Supported Platforms:

- Windows (Netsh)
- Linux (Nmcli)
- macOS (Airport Utility)

Collected Information:

- SSID
- Signal Strength
- Encryption Type
- Authentication Mode
- Frequency
- Channel Information
- Visibility Status

---

## 2. Threat Analysis Engine

The Threat Analysis Engine processes the collected network information and evaluates multiple cybersecurity indicators.

Several parameters contribute to the overall threat score, including:

- Open Network Detection
- Weak Encryption Algorithms
- Hidden Networks
- Signal Strength Variations
- Authentication Mechanisms
- Security Configuration

Each network is assigned:

- Threat Score (0–100)
- Risk Category
- Security Recommendation

---

## 3. Dashboard Module

The dashboard presents the analyzed information through multiple interactive visualizations including:

- Threat Distribution
- Signal Strength Charts
- Security Statistics
- Historical Scan Reports
- Network Details
- Geographic Visualization

---

# Workflow

The system performs the following sequence of operations:

1. Scan nearby Wi-Fi networks.
2. Collect network attributes.
3. Analyze security parameters.
4. Calculate threat score.
5. Classify network risk.
6. Store scan information.
7. Display results through the dashboard.

---

# Technology Stack

## Frontend

- React.js
- Vite
- Tailwind CSS
- Framer Motion
- React Leaflet
- Recharts

## Backend

- Node.js
- Express.js
- MongoDB
- Mongoose

## Development Tools

- Visual Studio Code
- Git
- GitHub
- npm

---

# Key Features

### Real-Time Wi-Fi Detection

Scans nearby wireless networks using native operating system utilities.

### Intelligent Threat Analysis

Evaluates wireless security using a custom rule-based threat scoring engine.

### Interactive Dashboard

Displays security information through responsive charts and visualizations.

### Historical Data Storage

Maintains previous scan results inside MongoDB for trend analysis.

### Cross-Platform Support

Supports Windows, Linux, and macOS without requiring changes to the application.

### Synthetic Network Generator

Automatically generates realistic Wi-Fi data whenever physical hardware scanning is unavailable.

---

# Project Architecture

```
             User

               │

      React Frontend

               │

      Express REST API

               │

 ┌─────────────┴─────────────┐

 Wi-Fi Scanner      Threat Engine

               │

          MongoDB Database

               │

     Dashboard Visualizations
```

---

# Project Directory Structure

```
SafeNet

├── client
│   ├── components
│   ├── pages
│   ├── services
│   ├── lib
│   └── assets
│
├── server
│   ├── routes
│   ├── models
│   ├── services
│   ├── config
│   └── utils
│
└── README.md
```

---

# Applications

SafeNet can be used for:

- Public Wi-Fi Security
- Cybersecurity Education
- Enterprise Network Auditing
- Security Awareness Programs
- Academic Demonstrations
- Wireless Network Research
- Cybersecurity Training
- Smart Campus Monitoring

---

# Future Enhancements

The project can be extended by integrating:

- Machine Learning-Based Threat Prediction
- Rogue Access Point Detection
- Evil Twin Detection
- Packet Capture Analysis
- Intrusion Detection Systems
- Threat Intelligence APIs
- Mobile Application
- Cloud Deployment
- VPN Recommendation System
- Enterprise Monitoring Dashboard

---

# Conclusion

SafeNet demonstrates how modern cybersecurity techniques can be integrated into an intelligent web application for improving wireless network security awareness. By combining real-time Wi-Fi scanning, threat analysis, interactive visualization, and historical reporting, the system enables users to make informed decisions before connecting to public networks.

The project serves as both a practical cybersecurity solution and an educational platform that illustrates the application of full-stack development, network security concepts, and intelligent analytics in addressing real-world cybersecurity challenges.

---

# Authors

**Nandishwar**

AI Developer | Cybersecurity Enthusiast

---

# License

This project is released under the MIT License.
