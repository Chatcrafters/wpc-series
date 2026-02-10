'use client';
import { useState } from "react";

const C = {
  primary: "#1B8E4A", accent: "#2ECC71", gold: "#D4A843", coral: "#E87040",
  blue: "#5CA4F0", bg: "#080C0A", bgCard: "#0D1210", bgLight: "#111916",
  text: "#F0F4F1", textMuted: "rgba(240,244,241,0.5)", textFaint: "rgba(240,244,241,0.3)",
  border: "rgba(27,142,74,0.15)", borderFaint: "rgba(240,244,241,0.06)",
};

const regionColors = {
  asia: { main: C.accent, bg: "rgba(46,204,113,0.06)", border: "rgba(46,204,113,0.15)", label: "APAC" },
  europe: { main: C.gold, bg: "rgba(212,168,67,0.06)", border: "rgba(212,168,67,0.15)", label: "Europe" },
  northamerica: { main: C.blue, bg: "rgba(92,164,240,0.06)", border: "rgba(92,164,240,0.15)", label: "North America" },
  latam: { main: C.coral, bg: "rgba(232,112,64,0.06)", border: "rgba(232,112,64,0.15)", label: "Latin America" },
  oceania: { main: "#A78BFA", bg: "rgba(167,139,250,0.06)", border: "rgba(167,139,250,0.15)", label: "Oceania" },
  africa: { main: "#F59E0B", bg: "rgba(245,158,11,0.06)", border: "rgba(245,158,11,0.15)", label: "Africa" },
};

/* ── REAL GPR RANKING DATA (Feb 2026) ── */
const rankings = {
  europe: {
    menSingles: {
      total: 421,
      players: [
        { rank: 1, name: "Bako Balint Gergo", age: 22, pts: 24900, events: 7, matchWL: "50-4", gamesWL: "56-4", country: "Hungary", flag: "🇭🇺" },
        { rank: 2, name: "Andrea Bosi", age: 24, pts: 14750, events: 5, matchWL: "24-3", gamesWL: "25-4", country: "Italy", flag: "🇮🇹" },
        { rank: 3, name: "Davide Vendrame", age: 25, pts: 11500, events: 8, matchWL: "29-17", gamesWL: "28-19", country: "Italy", flag: "🇮🇹" },
        { rank: 4, name: "Joshua Bright", age: 22, pts: 10700, events: 4, matchWL: "23-5", gamesWL: "27-6", country: "United Kingdom", flag: "🇬🇧" },
        { rank: 5, name: "Matteo Cugliari", age: 26, pts: 10100, events: 7, matchWL: "26-16", gamesWL: "28-19", country: "Italy", flag: "🇮🇹" },
        { rank: 6, name: "Alberto Seccia", age: 27, pts: 7800, events: 4, matchWL: "20-6", gamesWL: "21-6", country: "Italy", flag: "🇮🇹" },
        { rank: 7, name: "Theo Platel", age: 25, pts: 6850, events: 2, matchWL: "12-2", gamesWL: "13-3", country: "France", flag: "🇫🇷" },
        { rank: 8, name: "Filippo Digregorio", age: 61, pts: 6735, events: 9, matchWL: "30-21", gamesWL: "30-21", country: "Italy", flag: "🇮🇹" },
        { rank: 9, name: "Pawel Jankowiak", age: 27, pts: 6600, events: 4, matchWL: "18-7", gamesWL: "16-12", country: "Poland", flag: "🇵🇱" },
        { rank: 10, name: "Gianluca Togna", age: 45, pts: 6450, events: 5, matchWL: "25-5", gamesWL: "25-5", country: "Italy", flag: "🇮🇹" },
      ],
    },
    womenSingles: {
      total: 136,
      players: [
        { rank: 1, name: "Viktoria Kanichova", age: 28, pts: 12450, events: 6, matchWL: "26-7", gamesWL: "30-12", country: "Slovakia", flag: "🇸🇰" },
        { rank: 2, name: "Katie Morris", age: 28, pts: 10750, events: 2, matchWL: "15-1", gamesWL: "15-1", country: "United Kingdom", flag: "🇬🇧" },
        { rank: 3, name: "Karolina Owczarek", age: 28, pts: 9700, events: 3, matchWL: "16-2", gamesWL: "18-2", country: "Poland", flag: "🇵🇱" },
        { rank: 4, name: "Klara Thell Lenntorp", age: 30, pts: 9400, events: 4, matchWL: "21-4", gamesWL: "20-7", country: "Sweden", flag: "🇸🇪" },
        { rank: 5, name: "Chiara Francia", age: 18, pts: 7385, events: 3, matchWL: "14-4", gamesWL: "13-5", country: "Italy", flag: "🇮🇹" },
        { rank: 6, name: "Silvia Mocciola", age: 30, pts: 6450, events: 3, matchWL: "15-2", gamesWL: "15-2", country: "Italy", flag: "🇮🇹" },
        { rank: 7, name: "Karina Zustakova", age: 31, pts: 6200, events: 6, matchWL: "16-15", gamesWL: "17-20", country: "Slovakia", flag: "🇸🇰" },
        { rank: 8, name: "Marta Zajac", age: 26, pts: 4850, events: 2, matchWL: "10-3", gamesWL: "13-5", country: "Poland", flag: "🇵🇱" },
        { rank: 9, name: "Valentina Sudati", age: 25, pts: 4600, events: 1, matchWL: "5-2", gamesWL: "5-2", country: "Italy", flag: "🇮🇹" },
        { rank: 10, name: "Marina Sicic", age: 36, pts: 3650, events: 2, matchWL: "9-6", gamesWL: "11-7", country: "Serbia", flag: "🇷🇸" },
      ],
    },
    menDoubles: {
      total: 1402,
      players: [
        { rank: 1, name: "Filippo Digregorio", age: 61, pts: 30350, events: 15, matchWL: "74-24", gamesWL: "74-24", country: "Italy", flag: "🇮🇹" },
        { rank: 2, name: "Alessandro Cosimo Vitali", age: 27, pts: 17900, events: 9, matchWL: "49-13", gamesWL: "48-15", country: "Italy", flag: "🇮🇹" },
        { rank: 3, name: "Bako Balint Gergo", age: 22, pts: 16650, events: 7, matchWL: "36-14", gamesWL: "40-15", country: "Hungary", flag: "🇭🇺" },
        { rank: 4, name: "Davide Vendrame", age: 25, pts: 16300, events: 7, matchWL: "38-11", gamesWL: "39-12", country: "Italy", flag: "🇮🇹" },
        { rank: 5, name: "Andrea Di Michele", age: 43, pts: 15780, events: 15, matchWL: "50-40", gamesWL: "49-41", country: "Italy", flag: "🇮🇹" },
        { rank: 6, name: "Andrea Massignani", age: 55, pts: 15215, events: 15, matchWL: "54-33", gamesWL: "55-32", country: "Italy", flag: "🇮🇹" },
        { rank: 7, name: "Matteo Cugliari", age: 26, pts: 13650, events: 7, matchWL: "32-13", gamesWL: "35-16", country: "Italy", flag: "🇮🇹" },
        { rank: 8, name: "Augusto Avanzini", age: 60, pts: 13200, events: 7, matchWL: "28-10", gamesWL: "29-13", country: "Italy", flag: "🇮🇹" },
        { rank: 9, name: "Fabrizio Toppi", age: 44, pts: 13150, events: 8, matchWL: "36-14", gamesWL: "36-14", country: "Italy", flag: "🇮🇹" },
        { rank: 10, name: "Louis Laville", age: 31, pts: 12500, events: 2, matchWL: "17-1", gamesWL: "17-1", country: "United Kingdom", flag: "🇬🇧" },
      ],
    },
    womenDoubles: {
      total: 703,
      players: [
        { rank: 1, name: "Karolina Owczarek", age: 28, pts: 17850, events: 5, matchWL: "30-3", gamesWL: "34-4", country: "Poland", flag: "🇵🇱" },
        { rank: 2, name: "Karina Zustakova", age: 31, pts: 12900, events: 9, matchWL: "30-25", gamesWL: "34-34", country: "Slovakia", flag: "🇸🇰" },
        { rank: 3, name: "Viktoria Kanichova", age: 28, pts: 11800, events: 8, matchWL: "28-20", gamesWL: "34-25", country: "Slovakia", flag: "🇸🇰" },
        { rank: 4, name: "Silvia Mocciola", age: 30, pts: 11650, events: 7, matchWL: "28-8", gamesWL: "30-11", country: "Italy", flag: "🇮🇹" },
        { rank: 5, name: "Anna Maria Mangone", age: 63, pts: 8500, events: 9, matchWL: "28-4", gamesWL: "28-4", country: "Italy", flag: "🇮🇹" },
        { rank: 6, name: "Caroline Nothnagel", age: 38, pts: 8500, events: 2, matchWL: "12-1", gamesWL: "14-2", country: "Germany", flag: "🇩🇪" },
        { rank: 7, name: "Alma Thell Lenntorp", age: 30, pts: 8100, events: 4, matchWL: "15-9", gamesWL: "16-11", country: "Sweden", flag: "🇸🇪" },
        { rank: 7, name: "Klara Thell Lenntorp", age: 30, pts: 8100, events: 4, matchWL: "15-9", gamesWL: "16-11", country: "Sweden", flag: "🇸🇪" },
        { rank: 9, name: "Vittoria De Pasquale", age: 33, pts: 7200, events: 3, matchWL: "17-6", gamesWL: "20-7", country: "Italy", flag: "🇮🇹" },
        { rank: 10, name: "Lucia Ugge", age: 58, pts: 6700, events: 10, matchWL: "25-8", gamesWL: "25-8", country: "Italy", flag: "🇮🇹" },
      ],
    },
  },
  asia: {
    menSingles: {
      total: 846,
      players: [
        { rank: 1, name: "Ryan Lam", age: 30, pts: 16150, events: 6, matchWL: "36-7", gamesWL: "35-8", country: "Hong Kong", flag: "🇭🇰" },
        { rank: 2, name: "Sonu Kumar Vishwakarma", age: 24, pts: 15100, events: 4, matchWL: "28-1", gamesWL: "28-1", country: "India", flag: "🇮🇳" },
        { rank: 3, name: "Syed Uzair Sufi Syed Ibrahim", age: 21, pts: 12800, events: 7, matchWL: "37-11", gamesWL: "37-11", country: "Malaysia", flag: "🇲🇾" },
        { rank: 4, name: "Farreez Isoandar", age: 20, pts: 11980, events: 7, matchWL: "31-10", gamesWL: "30-11", country: "Malaysia", flag: "🇲🇾" },
        { rank: 5, name: "Hong Kit Wong", age: 28, pts: 10050, events: 2, matchWL: "16-1", gamesWL: "16-1", country: "Hong Kong", flag: "🇭🇰" },
        { rank: 6, name: "Ken Unique Dela Cruz", age: 26, pts: 9760, events: 6, matchWL: "25-14", gamesWL: "25-14", country: "Philippines", flag: "🇵🇭" },
        { rank: 7, name: "Avinash Kumar", age: 25, pts: 8720, events: 5, matchWL: "24-7", gamesWL: "24-7", country: "India", flag: "🇮🇳" },
        { rank: 8, name: "Worawut Klinruen", age: 35, pts: 7980, events: 6, matchWL: "22-10", gamesWL: "22-10", country: "Thailand", flag: "🇹🇭" },
        { rank: 9, name: "Patchaphon Lertritkornchai", age: 25, pts: 7600, events: 6, matchWL: "20-11", gamesWL: "20-11", country: "Thailand", flag: "🇹🇭" },
        { rank: 10, name: "Muhammad Aiman Hamdan", age: 25, pts: 7200, events: 4, matchWL: "18-9", gamesWL: "18-9", country: "Malaysia", flag: "🇲🇾" },
      ],
    },
    womenSingles: {
      total: 211,
      players: [
        { rank: 1, name: "Angie Bong", age: 29, pts: 11690, events: 11, matchWL: "39-22", gamesWL: "39-22", country: "Indonesia", flag: "🇮🇩" },
        { rank: 2, name: "Anna Clarice Patrimonio", age: 33, pts: 9200, events: 5, matchWL: "19-8", gamesWL: "19-8", country: "Philippines", flag: "🇵🇭" },
        { rank: 3, name: "Mihae Kwon", age: 26, pts: 8200, events: 4, matchWL: "17-5", gamesWL: "17-5", country: "Korea, South", flag: "🇰🇷" },
        { rank: 4, name: "Mihika Yadav", age: 27, pts: 8000, events: 2, matchWL: "13-1", gamesWL: "13-1", country: "India", flag: "🇮🇳" },
        { rank: 5, name: "Venise Chan", age: 37, pts: 7750, events: 2, matchWL: "11-2", gamesWL: "11-2", country: "Hong Kong", flag: "🇭🇰" },
        { rank: 6, name: "Lam Ying Suet", age: 28, pts: 7400, events: 3, matchWL: "15-3", gamesWL: "14-4", country: "Hong Kong", flag: "🇭🇰" },
        { rank: 7, name: "Noelle Nikki Camille Zoleta", age: 34, pts: 7280, events: 6, matchWL: "18-13", gamesWL: "19-12", country: "Philippines", flag: "🇵🇭" },
        { rank: 8, name: "Ariana Muralidharan", age: 30, pts: 6990, events: 4, matchWL: "19-2", gamesWL: "19-2", country: "Malaysia", flag: "🇲🇾" },
        { rank: 9, name: "Karina Aditya Dwipayani", age: 21, pts: 6900, events: 4, matchWL: "16-8", gamesWL: "15-9", country: "Indonesia", flag: "🇮🇩" },
        { rank: 10, name: "Eugenia David", age: 22, pts: 6100, events: 5, matchWL: "19-8", gamesWL: "18-9", country: "Malaysia", flag: "🇲🇾" },
      ],
    },
    menDoubles: {
      total: 2684,
      players: [
        { rank: 1, name: "Mayur Patil", age: 27, pts: 22400, events: 7, matchWL: "45-6", gamesWL: "45-6", country: "India", flag: "🇮🇳" },
        { rank: 2, name: "Ryan Lam", age: 30, pts: 21380, events: 8, matchWL: "43-7", gamesWL: "43-7", country: "Hong Kong", flag: "🇭🇰" },
        { rank: 3, name: "Colin Wong Wei Ming", age: 30, pts: 21300, events: 6, matchWL: "46-4", gamesWL: "46-7", country: "Malaysia", flag: "🇲🇾" },
        { rank: 4, name: "Syed Uzair Sufi Syed Ibrahim", age: 21, pts: 19380, events: 8, matchWL: "47-12", gamesWL: "48-11", country: "Malaysia", flag: "🇲🇾" },
        { rank: 5, name: "Carlos Rubio", age: 40, pts: 15750, events: 5, matchWL: "33-7", gamesWL: "32-8", country: "Vietnam", flag: "🇻🇳" },
        { rank: 6, name: "Muhammad Aiman Hamdan", age: 25, pts: 15000, events: 7, matchWL: "37-10", gamesWL: "38-9", country: "Malaysia", flag: "🇲🇾" },
        { rank: 7, name: "Bagoes Adam", age: 35, pts: 13364, events: 7, matchWL: "41-8", gamesWL: "45-8", country: "Indonesia", flag: "🇮🇩" },
        { rank: 8, name: "Patchaphon Lertritkornchai", age: 25, pts: 12700, events: 7, matchWL: "36-12", gamesWL: "34-13", country: "Thailand", flag: "🇹🇭" },
        { rank: 9, name: "Kim Ivor Saraza", age: 34, pts: 11910, events: 6, matchWL: "28-10", gamesWL: "29-10", country: "Philippines", flag: "🇵🇭" },
        { rank: 10, name: "Frisandyo Fauzan", age: 22, pts: 11600, events: 11, matchWL: "44-21", gamesWL: "46-22", country: "Indonesia", flag: "🇮🇩" },
      ],
    },
    womenDoubles: {
      total: 1000,
      players: [
        { rank: 1, name: "Karina Aditya Dwipayani", age: 21, pts: 24700, events: 9, matchWL: "54-6", gamesWL: "60-7", country: "Indonesia", flag: "🇮🇩" },
        { rank: 2, name: "Isha Lakhani", age: 41, pts: 16350, events: 6, matchWL: "34-6", gamesWL: "34-6", country: "India", flag: "🇮🇳" },
        { rank: 3, name: "Patricia Raymundo", age: 24, pts: 12960, events: 8, matchWL: "32-13", gamesWL: "31-16", country: "Philippines", flag: "🇵🇭" },
        { rank: 4, name: "Ari Adelya", age: 18, pts: 12650, events: 7, matchWL: "37-6", gamesWL: "44-7", country: "Indonesia", flag: "🇮🇩" },
        { rank: 5, name: "Kwan Wun Man", age: 28, pts: 11090, events: 5, matchWL: "22-6", gamesWL: "21-7", country: "Hong Kong", flag: "🇭🇰" },
        { rank: 6, name: "Mihae Kwon", age: 26, pts: 10500, events: 5, matchWL: "24-7", gamesWL: "24-7", country: "Korea, South", flag: "🇰🇷" },
        { rank: 7, name: "Anna Clarice Patrimonio", age: 33, pts: 10050, events: 5, matchWL: "20-12", gamesWL: "24-10", country: "Philippines", flag: "🇵🇭" },
        { rank: 8, name: "Desak Bija", age: 45, pts: 9650, events: 6, matchWL: "30-6", gamesWL: "37-7", country: "Indonesia", flag: "🇮🇩" },
        { rank: 9, name: "Medelene Ramos-Saraza", age: 33, pts: 9480, events: 6, matchWL: "22-11", gamesWL: "21-14", country: "Philippines", flag: "🇵🇭" },
        { rank: 10, name: "Noelle Nikki Camille Zoleta", age: 34, pts: 9350, events: 6, matchWL: "24-13", gamesWL: "24-14", country: "Philippines", flag: "🇵🇭" },
      ],
    },
  },
  northamerica: {
    menSingles: {
      total: 23,
      players: [
        { rank: 1, name: "Wen Jin Lee", age: 20, pts: 1660, events: 4, matchWL: "7-15", gamesWL: "7-15", country: "USA", flag: "🇺🇸" },
        { rank: 2, name: "Matthew Mead", age: 30, pts: 1350, events: 1, matchWL: "4-1", gamesWL: "4-1", country: "USA", flag: "🇺🇸" },
        { rank: 3, name: "Paul Szawranskyj", age: 53, pts: 900, events: 1, matchWL: "6-0", gamesWL: "6-0", country: "USA", flag: "🇺🇸" },
        { rank: 4, name: "Jacky Lau", age: 38, pts: 900, events: 1, matchWL: "3-2", gamesWL: "3-2", country: "USA", flag: "🇺🇸" },
        { rank: 5, name: "Susmith Barigidad", age: 31, pts: 855, events: 1, matchWL: "6-1", gamesWL: "6-1", country: "USA", flag: "🇺🇸" },
        { rank: 6, name: "Nicklaus Vu", age: 16, pts: 800, events: 1, matchWL: "2-2", gamesWL: "2-2", country: "USA", flag: "🇺🇸" },
        { rank: 7, name: "Dylan Zuvic", age: 31, pts: 600, events: 1, matchWL: "4-1", gamesWL: "4-1", country: "Canada", flag: "🇨🇦" },
        { rank: 8, name: "Saharat Kaewpoka", age: 37, pts: 600, events: 1, matchWL: "2-2", gamesWL: "2-2", country: "USA", flag: "🇺🇸" },
        { rank: 9, name: "Brett Keeling", age: 22, pts: 600, events: 1, matchWL: "2-3", gamesWL: "2-3", country: "USA", flag: "🇺🇸" },
        { rank: 10, name: "Mark Larson", age: 40, pts: 600, events: 1, matchWL: "2-4", gamesWL: "2-4", country: "USA", flag: "🇺🇸" },
      ],
    },
    womenSingles: {
      total: 10,
      players: [
        { rank: 1, name: "Jas Almaguer", age: 31, pts: 4500, events: 3, matchWL: "10-6", gamesWL: "10-6", country: "USA", flag: "🇺🇸" },
        { rank: 2, name: "Shelby Bates", age: 35, pts: 3250, events: 1, matchWL: "6-2", gamesWL: "5-3", country: "USA", flag: "🇺🇸" },
        { rank: 3, name: "Alexia Zatarain", age: 37, pts: 2000, events: 1, matchWL: "4-2", gamesWL: "4-2", country: "USA", flag: "🇺🇸" },
        { rank: 4, name: "Joanna Stark", age: 36, pts: 405, events: 1, matchWL: "4-2", gamesWL: "4-3", country: "USA", flag: "🇺🇸" },
        { rank: 5, name: "Solvi Szawranskyj", age: 60, pts: 315, events: 1, matchWL: "3-1", gamesWL: "3-1", country: "USA", flag: "🇺🇸" },
        { rank: 6, name: "Olivia Pranantoputri", age: 29, pts: 300, events: 1, matchWL: "2-2", gamesWL: "2-2", country: "Canada", flag: "🇨🇦" },
        { rank: 7, name: "Olivia Thoele", age: 32, pts: 300, events: 1, matchWL: "1-2", gamesWL: "1-2", country: "USA", flag: "🇺🇸" },
        { rank: 8, name: "Jess Richardson", age: 51, pts: 180, events: 1, matchWL: "2-4", gamesWL: "2-4", country: "USA", flag: "🇺🇸" },
        { rank: 9, name: "Katie Swan", age: 36, pts: 90, events: 1, matchWL: "1-3", gamesWL: "1-3", country: "Canada", flag: "🇨🇦" },
        { rank: 10, name: "Neem Shamsuddin", age: 27, pts: 0, events: 1, matchWL: "0-4", gamesWL: "0-4", country: "USA", flag: "🇺🇸" },
      ],
    },
    menDoubles: {
      total: 73,
      players: [
        { rank: 1, name: "Roman Estareja", age: 33, pts: 13850, events: 5, matchWL: "30-3", gamesWL: "30-3", country: "USA", flag: "🇺🇸" },
        { rank: 2, name: "Miguel Delgado", age: 36, pts: 3450, events: 1, matchWL: "8-0", gamesWL: "10-0", country: "Guatemala", flag: "🇬🇹" },
        { rank: 2, name: "Luis Rodriguez", age: 30, pts: 3450, events: 1, matchWL: "8-0", gamesWL: "10-0", country: "Guatemala", flag: "🇬🇹" },
        { rank: 4, name: "Rouzbeh Ghotbi", age: 46, pts: 3400, events: 2, matchWL: "10-2", gamesWL: "10-2", country: "USA", flag: "🇺🇸" },
        { rank: 5, name: "Danny Hu", age: 39, pts: 3050, events: 3, matchWL: "8-10", gamesWL: "8-10", country: "USA", flag: "🇺🇸" },
        { rank: 6, name: "Flynn Orton", age: 19, pts: 3000, events: 1, matchWL: "6-1", gamesWL: "6-1", country: "USA", flag: "🇺🇸" },
        { rank: 7, name: "Nicholas Khamphilath", age: 26, pts: 2600, events: 1, matchWL: "9-0", gamesWL: "11-1", country: "USA", flag: "🇺🇸" },
        { rank: 8, name: "Abel Marroquin", age: 21, pts: 2250, events: 1, matchWL: "5-3", gamesWL: "6-4", country: "Guatemala", flag: "🇬🇹" },
        { rank: 8, name: "Luis Pedro Matta", age: 26, pts: 2250, events: 1, matchWL: "5-3", gamesWL: "6-4", country: "Guatemala", flag: "🇬🇹" },
        { rank: 10, name: "Lance Hames", age: 35, pts: 2100, events: 4, matchWL: "7-11", gamesWL: "7-11", country: "USA", flag: "🇺🇸" },
      ],
    },
    womenDoubles: {
      total: 29,
      players: [
        { rank: 1, name: "Jas Almaguer", age: 31, pts: 10850, events: 5, matchWL: "20-7", gamesWL: "19-8", country: "USA", flag: "🇺🇸" },
        { rank: 2, name: "Shelby Bates", age: 35, pts: 5250, events: 1, matchWL: "7-0", gamesWL: "7-0", country: "USA", flag: "🇺🇸" },
        { rank: 3, name: "Neem Shamsuddin", age: 27, pts: 3600, events: 2, matchWL: "9-3", gamesWL: "9-3", country: "USA", flag: "🇺🇸" },
        { rank: 4, name: "Olivia Thoele", age: 32, pts: 1400, events: 2, matchWL: "4-5", gamesWL: "4-5", country: "USA", flag: "🇺🇸" },
        { rank: 5, name: "Kelly Linart", age: 23, pts: 1200, events: 2, matchWL: "4-5", gamesWL: "4-5", country: "USA", flag: "🇺🇸" },
        { rank: 6, name: "Alexia Zatarain", age: 37, pts: 1000, events: 1, matchWL: "2-2", gamesWL: "2-2", country: "USA", flag: "🇺🇸" },
        { rank: 7, name: "Monica Crawford", age: 63, pts: 900, events: 2, matchWL: "3-3", gamesWL: "3-3", country: "USA", flag: "🇺🇸" },
        { rank: 8, name: "Clarissa Year", age: 14, pts: 800, events: 1, matchWL: "2-2", gamesWL: "2-2", country: "USA", flag: "🇺🇸" },
        { rank: 9, name: "Lindsey Brady", age: 41, pts: 600, events: 1, matchWL: "4-3", gamesWL: "5-2", country: "USA", flag: "🇺🇸" },
        { rank: 10, name: "Solvi Szawranskyj", age: 60, pts: 405, events: 1, matchWL: "4-1", gamesWL: "3-2", country: "USA", flag: "🇺🇸" },
      ],
    },
  },
  latam: {
    menSingles: {
      total: 5,
      players: [
        { rank: 1, name: "Juan Pinilla", age: 28, pts: 3750, events: 2, matchWL: "7-5", gamesWL: "7-5", country: "Colombia", flag: "🇨🇴" },
        { rank: 2, name: "Fernando Iván Zurita", age: 29, pts: 2850, events: 2, matchWL: "7-3", gamesWL: "7-3", country: "Argentina", flag: "🇦🇷" },
        { rank: 3, name: "Nasser Pena", age: 26, pts: 2750, events: 1, matchWL: "5-2", gamesWL: "5-2", country: "Colombia", flag: "🇨🇴" },
        { rank: 4, name: "Miguel Hernandez", age: 31, pts: 1000, events: 1, matchWL: "2-3", gamesWL: "2-3", country: "Mexico", flag: "🇲🇽" },
        { rank: 5, name: "Damian Figueroa", age: 52, pts: 1000, events: 1, matchWL: "2-3", gamesWL: "2-3", country: "Argentina", flag: "🇦🇷" },
      ],
    },
    womenSingles: {
      total: 1,
      players: [
        { rank: 1, name: "Carlota Trevino", age: 34, pts: 2000, events: 1, matchWL: "4-2", gamesWL: "4-2", country: "Mexico", flag: "🇲🇽" },
      ],
    },
    menDoubles: {
      total: 21,
      players: [
        { rank: 1, name: "Nasser Pena", age: 26, pts: 8300, events: 3, matchWL: "19-3", gamesWL: "21-3", country: "Colombia", flag: "🇨🇴" },
        { rank: 2, name: "Juan Pinilla", age: 28, pts: 5750, events: 2, matchWL: "13-2", gamesWL: "15-2", country: "Colombia", flag: "🇨🇴" },
        { rank: 3, name: "Miguel Hernandez", age: 31, pts: 3550, events: 2, matchWL: "8-5", gamesWL: "8-5", country: "Mexico", flag: "🇲🇽" },
        { rank: 4, name: "Lino Corral", age: 40, pts: 2850, events: 1, matchWL: "7-2", gamesWL: "8-3", country: "Colombia", flag: "🇨🇴" },
        { rank: 4, name: "Juan Manuel Pinzón", age: 29, pts: 2850, events: 1, matchWL: "7-2", gamesWL: "8-3", country: "Colombia", flag: "🇨🇴" },
        { rank: 6, name: "Damian Figueroa", age: 52, pts: 2700, events: 2, matchWL: "7-4", gamesWL: "7-4", country: "Argentina", flag: "🇦🇷" },
        { rank: 6, name: "Fernando Iván Zurita", age: 29, pts: 2700, events: 2, matchWL: "7-4", gamesWL: "7-4", country: "Argentina", flag: "🇦🇷" },
        { rank: 8, name: "Santiago Muñoz", age: 35, pts: 1650, events: 1, matchWL: "5-4", gamesWL: "6-5", country: "Colombia", flag: "🇨🇴" },
        { rank: 8, name: "Miguel Wagner", age: 24, pts: 1650, events: 1, matchWL: "5-4", gamesWL: "6-5", country: "Colombia", flag: "🇨🇴" },
        { rank: 10, name: "Pablo Felipe Montes Marin", age: 50, pts: 1350, events: 1, matchWL: "4-5", gamesWL: "4-7", country: "Colombia", flag: "🇨🇴" },
      ],
    },
    womenDoubles: {
      total: 12,
      players: [
        { rank: 1, name: "Luisa Eslava", age: 27, pts: 2850, events: 1, matchWL: "6-0", gamesWL: "8-1", country: "Colombia", flag: "🇨🇴" },
        { rank: 1, name: "Dana Hurtado", age: 26, pts: 2850, events: 1, matchWL: "6-0", gamesWL: "8-1", country: "Colombia", flag: "🇨🇴" },
        { rank: 3, name: "Carolina Rodriguez", age: 45, pts: 1950, events: 1, matchWL: "4-2", gamesWL: "6-3", country: "Colombia", flag: "🇨🇴" },
        { rank: 3, name: "Ana Sanchez", age: 31, pts: 1950, events: 1, matchWL: "4-2", gamesWL: "6-3", country: "Colombia", flag: "🇨🇴" },
        { rank: 5, name: "Carlota Trevino", age: 34, pts: 1000, events: 1, matchWL: "2-2", gamesWL: "2-2", country: "Mexico", flag: "🇲🇽" },
        { rank: 6, name: "Sol Monjes", age: 37, pts: 800, events: 1, matchWL: "4-1", gamesWL: "4-1", country: "Argentina", flag: "🇦🇷" },
        { rank: 7, name: "Adriana Pérez de la Espriella", age: 54, pts: 750, events: 1, matchWL: "2-4", gamesWL: "3-5", country: "Colombia", flag: "🇨🇴" },
        { rank: 7, name: "Elisa Villegas", age: 48, pts: 750, events: 1, matchWL: "2-4", gamesWL: "3-5", country: "Colombia", flag: "🇨🇴" },
        { rank: 9, name: "Cecilia Gomez", age: 48, pts: 750, events: 1, matchWL: "2-4", gamesWL: "2-6", country: "Colombia", flag: "🇨🇴" },
        { rank: 9, name: "Sofia Marrugo", age: 21, pts: 750, events: 1, matchWL: "2-4", gamesWL: "2-6", country: "Colombia", flag: "🇨🇴" },
      ],
    },
  },
  oceania: {
    menSingles: {
      total: 10,
      players: [
        { rank: 1, name: "Harrison Brown", age: 27, pts: 10250, events: 2, matchWL: "15-1", gamesWL: "15-1", country: "Australia", flag: "🇦🇺" },
        { rank: 2, name: "Liam Jesperson", age: 19, pts: 2000, events: 1, matchWL: "4-2", gamesWL: "4-2", country: "Australia", flag: "🇦🇺" },
        { rank: 3, name: "George Paschalidis", age: 37, pts: 1650, events: 1, matchWL: "5-1", gamesWL: "5-1", country: "Australia", flag: "🇦🇺" },
        { rank: 4, name: "Adam Clark", age: 28, pts: 915, events: 2, matchWL: "6-4", gamesWL: "6-4", country: "Australia", flag: "🇦🇺" },
        { rank: 5, name: "Andy Amattayakul", age: 31, pts: 700, events: 3, matchWL: "2-10", gamesWL: "2-10", country: "Australia", flag: "🇦🇺" },
        { rank: 6, name: "Joshua Norman", age: 25, pts: 600, events: 1, matchWL: "4-1", gamesWL: "4-1", country: "Australia", flag: "🇦🇺" },
        { rank: 7, name: "Jake Buchanan", age: 33, pts: 300, events: 1, matchWL: "2-2", gamesWL: "2-2", country: "Australia", flag: "🇦🇺" },
        { rank: 8, name: "Lachlan Smith", age: 12, pts: 120, events: 1, matchWL: "1-4", gamesWL: "1-4", country: "Australia", flag: "🇦🇺" },
        { rank: 9, name: "Ashvin Isaac", age: 40, pts: 0, events: 1, matchWL: "0-2", gamesWL: "0-2", country: "Australia", flag: "🇦🇺" },
        { rank: 10, name: "Oliver Vesey", age: 33, pts: 0, events: 1, matchWL: "0-4", gamesWL: "0-4", country: "Australia", flag: "🇦🇺" },
      ],
    },
    womenSingles: {
      total: 6,
      players: [
        { rank: 1, name: "Sahra Dennehy", age: 23, pts: 6000, events: 1, matchWL: "8-0", gamesWL: "8-0", country: "Australia", flag: "🇦🇺" },
        { rank: 2, name: "Kaitlynn Hart", age: 23, pts: 2000, events: 1, matchWL: "4-2", gamesWL: "4-2", country: "Australia", flag: "🇦🇺" },
        { rank: 3, name: "Zoey Daggmarr", age: 21, pts: 1050, events: 1, matchWL: "3-3", gamesWL: "4-2", country: "Australia", flag: "🇦🇺" },
        { rank: 4, name: "Tayah Cross", age: 27, pts: 1000, events: 1, matchWL: "2-3", gamesWL: "2-3", country: "Australia", flag: "🇦🇺" },
        { rank: 5, name: "Maggie Velloso", age: 31, pts: 400, events: 1, matchWL: "2-2", gamesWL: "2-2", country: "Guam", flag: "🇬🇺" },
        { rank: 6, name: "Charlene Leung", age: 42, pts: 0, events: 1, matchWL: "0-2", gamesWL: "0-2", country: "Australia", flag: "🇦🇺" },
      ],
    },
    menDoubles: {
      total: 72,
      players: [
        { rank: 1, name: "Martin Clark", age: 61, pts: 7300, events: 3, matchWL: "15-4", gamesWL: "15-4", country: "Australia", flag: "🇦🇺" },
        { rank: 2, name: "Harrison Brown", age: 27, pts: 6500, events: 2, matchWL: "12-4", gamesWL: "11-5", country: "Australia", flag: "🇦🇺" },
        { rank: 3, name: "Andy Amattayakul", age: 31, pts: 4400, events: 3, matchWL: "14-7", gamesWL: "13-8", country: "Australia", flag: "🇦🇺" },
        { rank: 4, name: "Tony Truong", age: 37, pts: 2200, events: 1, matchWL: "5-2", gamesWL: "5-2", country: "Australia", flag: "🇦🇺" },
        { rank: 5, name: "Liam Jesperson", age: 19, pts: 2000, events: 1, matchWL: "4-3", gamesWL: "4-3", country: "Australia", flag: "🇦🇺" },
        { rank: 6, name: "Leighton Christoffersen", age: 50, pts: 1200, events: 1, matchWL: "8-0", gamesWL: "11-1", country: "New Zealand", flag: "🇳🇿" },
        { rank: 6, name: "Jonathan Wilson", age: 54, pts: 1200, events: 1, matchWL: "8-0", gamesWL: "11-1", country: "New Zealand", flag: "🇳🇿" },
        { rank: 8, name: "Adam Smith", age: 40, pts: 1100, events: 3, matchWL: "3-9", gamesWL: "3-9", country: "Australia", flag: "🇦🇺" },
        { rank: 9, name: "Augustino Kondylis", age: 31, pts: 1000, events: 1, matchWL: "7-1", gamesWL: "9-2", country: "New Zealand", flag: "🇳🇿" },
        { rank: 9, name: "Harrison Young", age: 27, pts: 1000, events: 1, matchWL: "7-1", gamesWL: "9-2", country: "New Zealand", flag: "🇳🇿" },
      ],
    },
    womenDoubles: {
      total: 36,
      players: [
        { rank: 1, name: "Kaitlynn Hart", age: 23, pts: 5250, events: 1, matchWL: "7-0", gamesWL: "7-0", country: "Australia", flag: "🇦🇺" },
        { rank: 2, name: "Fab Lorenzon", age: 51, pts: 1300, events: 2, matchWL: "7-5", gamesWL: "8-4", country: "Australia", flag: "🇦🇺" },
        { rank: 3, name: "Tayah Cross", age: 27, pts: 1000, events: 1, matchWL: "2-2", gamesWL: "2-2", country: "Australia", flag: "🇦🇺" },
        { rank: 4, name: "Brooke Paynter", age: 36, pts: 700, events: 1, matchWL: "7-0", gamesWL: "7-0", country: "New Zealand", flag: "🇳🇿" },
        { rank: 4, name: "Katie Potter", age: 50, pts: 700, events: 1, matchWL: "7-0", gamesWL: "7-0", country: "New Zealand", flag: "🇳🇿" },
        { rank: 6, name: "Sheree Johnstone", age: 54, pts: 600, events: 1, matchWL: "6-1", gamesWL: "6-1", country: "New Zealand", flag: "🇳🇿" },
        { rank: 6, name: "Janine Ross", age: 62, pts: 600, events: 1, matchWL: "6-1", gamesWL: "6-1", country: "New Zealand", flag: "🇳🇿" },
        { rank: 8, name: "Dawn Ballagh", age: 50, pts: 500, events: 1, matchWL: "5-2", gamesWL: "5-2", country: "New Zealand", flag: "🇳🇿" },
        { rank: 8, name: "Bene Duprouilh", age: 44, pts: 500, events: 1, matchWL: "5-2", gamesWL: "5-2", country: "New Zealand", flag: "🇳🇿" },
        { rank: 10, name: "Holly Christensen", age: 29, pts: 400, events: 1, matchWL: "4-3", gamesWL: "4-3", country: "New Zealand", flag: "🇳🇿" },
      ],
    },
  },
  africa: {
    menSingles: {
      total: 2,
      players: [
        { rank: 1, name: "Sherif Zaher", age: 47, pts: 5700, events: 3, matchWL: "14-5", gamesWL: "14-9", country: "Egypt", flag: "🇪🇬" },
        { rank: 2, name: "Ty Zaher", age: 15, pts: 2956, events: 5, matchWL: "16-11", gamesWL: "17-10", country: "Egypt", flag: "🇪🇬" },
      ],
    },
    womenDoubles: {
      total: 4,
      players: [
        { rank: 1, name: "Tessa Bruyns", age: 43, pts: 450, events: 1, matchWL: "1-3", gamesWL: "1-5", country: "South Africa", flag: "🇿🇦" },
        { rank: 2, name: "Marie Coetsee", age: 56, pts: 225, events: 2, matchWL: "4-5", gamesWL: "4-5", country: "South Africa", flag: "🇿🇦" },
        { rank: 2, name: "Elsabie De Beer", age: 61, pts: 225, events: 2, matchWL: "4-5", gamesWL: "4-5", country: "South Africa", flag: "🇿🇦" },
        { rank: 4, name: "Pimlapat Sukaumpaichit", age: 52, pts: 180, events: 1, matchWL: "6-0", gamesWL: "6-0", country: "Sierra Leone", flag: "🇸🇱" },
      ],
    },
  },
};

export default function RankingsPage() {
  const [region, setRegion] = useState("europe");
  const [category, setCategory] = useState("menSingles");

  const rc = regionColors[region];
  const data = rankings[region]?.[category];
  const categoryLabels = {
    menSingles: "Men's Singles",
    womenSingles: "Women's Singles",
    menDoubles: "Men's Doubles",
    womenDoubles: "Women's Doubles",
  };

  return (
    <div style={{ fontFamily: "'Outfit', sans-serif", background: C.bg, color: C.text, minHeight: "100vh" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800;900&family=DM+Serif+Display:ital@0;1&display=swap');
        * { margin: 0; padding: 0; box-sizing: border-box; }
        a { color: inherit; text-decoration: none; }
      `}</style>

      {/* Nav */}
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        padding: "16px 40px", display: "flex", justifyContent: "space-between", alignItems: "center",
        background: "rgba(8,12,10,0.92)", backdropFilter: "blur(20px)",
        borderBottom: `1px solid ${C.borderFaint}`,
      }}>
        <a href="/" style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{ fontWeight: 800, fontSize: 24, letterSpacing: 3, color: C.primary }}>WPC</span>
          <span style={{ fontWeight: 300, fontSize: 16, letterSpacing: 6, textTransform: "uppercase", color: C.textFaint }}>SERIES</span>
        </a>
        <div style={{ display: "flex", gap: 32, fontSize: 13, fontWeight: 500, letterSpacing: 1.5, textTransform: "uppercase" }}>
          <a href="/#destinations" style={{ color: C.textMuted, transition: "color 0.3s" }}>Destinations</a>
          <a href="/#calendar" style={{ color: C.textMuted }}>Calendar</a>
          <a href="/rankings" style={{ color: C.gold, fontWeight: 700 }}>Rankings</a>
          <a href="/#hall-of-fame" style={{ color: C.textMuted }}>Hall of Fame</a>
          <a href="/partners" style={{ color: C.textMuted }}>Partners</a>
        </div>
      </nav>

      {/* Hero */}
      <section style={{
        paddingTop: 140, paddingBottom: 60, textAlign: "center",
        background: `linear-gradient(180deg, ${C.bg}, ${rc.bg}, ${C.bg})`,
      }}>
        <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: 4, textTransform: "uppercase", color: rc.main, marginBottom: 14 }}>
          Global Pickleball Rankings (GPR)
        </div>
        <h1 style={{ fontFamily: "'DM Serif Display', serif", fontSize: "clamp(36px, 5vw, 56px)", marginBottom: 16 }}>
          Continental <span style={{ color: rc.main }}>Rankings</span>
        </h1>
        <p style={{ fontSize: 17, color: C.textMuted, maxWidth: 560, margin: "0 auto", lineHeight: 1.6 }}>
          Official WPC Series rankings powered by <a href="https://pickleball.global/rankings" target="_blank" rel="noopener noreferrer" style={{ color: rc.main, fontWeight: 600 }}>pickleball.global</a>. 
          Based on 15 best event results during last 52 weeks.
        </p>
      </section>

      {/* Controls */}
      <div style={{ maxWidth: 1000, margin: "0 auto", padding: "0 20px" }}>
        {/* Region Tabs */}
        <div style={{ display: "flex", justifyContent: "center", gap: 12, marginBottom: 20 }}>
          {Object.entries(regionColors).map(([key, val]) => (
            <button key={key} onClick={() => setRegion(key)} style={{
              padding: "12px 32px", borderRadius: 8, fontSize: 13, fontWeight: 700,
              letterSpacing: 2, textTransform: "uppercase", cursor: "pointer", transition: "all 0.3s",
              fontFamily: "'Outfit', sans-serif",
              background: region === key ? val.main : "transparent",
              color: region === key ? "#080C0A" : val.main,
              border: `1px solid ${region === key ? val.main : val.border}`,
            }}>
              {val.label}
            </button>
          ))}
        </div>

        {/* Category Tabs */}
        <div style={{ display: "flex", justifyContent: "center", gap: 8, marginBottom: 40 }}>
          {Object.entries(categoryLabels).map(([key, label]) => {
            const available = rankings[region]?.[key];
            return (
              <button key={key} onClick={() => available && setCategory(key)} style={{
                padding: "8px 20px", borderRadius: 6, fontSize: 12, fontWeight: 600,
                letterSpacing: 1.5, textTransform: "uppercase", cursor: available ? "pointer" : "default",
                fontFamily: "'Outfit', sans-serif", transition: "all 0.3s",
                background: category === key ? `${rc.main}20` : "transparent",
                color: category === key ? rc.main : available ? C.textMuted : C.textFaint,
                border: `1px solid ${category === key ? `${rc.main}40` : C.borderFaint}`,
                opacity: available ? 1 : 0.4,
              }}>
                {label} {!available && "·"}
              </button>
            );
          })}
        </div>

        {/* Rankings Table */}
        {data ? (
          <>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
              <div style={{ fontSize: 13, color: C.textFaint }}>
                <span style={{ color: rc.main, fontWeight: 700 }}>{data.total}</span> registered players in {regionColors[region].label} {categoryLabels[category]}
              </div>
              <div style={{ fontSize: 11, letterSpacing: 1.5, textTransform: "uppercase", color: C.textFaint }}>
                Updated Feb 2026
              </div>
            </div>

            {/* #1 Featured Card */}
            {data.players[0] && (
              <div style={{
                background: `linear-gradient(135deg, ${rc.bg}, ${C.bgCard})`,
                border: `1px solid ${rc.border}`, borderRadius: 16, padding: 32, marginBottom: 24,
                display: "grid", gridTemplateColumns: "auto 1fr auto", gap: 24, alignItems: "center",
                position: "relative", overflow: "hidden",
              }}>
                <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 3, background: `linear-gradient(90deg, ${rc.main}, transparent)` }} />
                <div style={{
                  width: 80, height: 80, borderRadius: "50%",
                  background: `linear-gradient(145deg, ${rc.main}30, ${rc.main}10)`,
                  border: `2px solid ${rc.main}50`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontFamily: "'DM Serif Display', serif", fontSize: 28, color: rc.main,
                }}>
                  {data.players[0].flag}
                </div>
                <div>
                  <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: 2, textTransform: "uppercase", color: rc.main, marginBottom: 4 }}>
                    #1 — {regionColors[region].label} {categoryLabels[category]}
                  </div>
                  <div style={{ fontFamily: "'DM Serif Display', serif", fontSize: 32, marginBottom: 4 }}>
                    {data.players[0].name}
                  </div>
                  <div style={{ fontSize: 14, color: C.textMuted }}>
                    {data.players[0].flag} {data.players[0].country} · Age {data.players[0].age} · {data.players[0].events} events · {data.players[0].matchWL} matches
                  </div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div style={{ fontFamily: "'DM Serif Display', serif", fontSize: 42, color: rc.main, lineHeight: 1 }}>
                    {data.players[0].pts.toLocaleString()}
                  </div>
                  <div style={{ fontSize: 11, letterSpacing: 2, textTransform: "uppercase", color: C.textFaint, marginTop: 4 }}>GPR Points</div>
                </div>
              </div>
            )}

            {/* Table */}
            <div style={{
              background: C.bgCard, border: `1px solid ${C.borderFaint}`, borderRadius: 12,
              overflow: "hidden",
            }}>
              {/* Header */}
              <div style={{
                display: "grid", gridTemplateColumns: "50px 1fr 60px 100px 80px 80px 120px",
                padding: "14px 20px", borderBottom: `1px solid ${C.borderFaint}`,
                fontSize: 10, fontWeight: 700, letterSpacing: 2, textTransform: "uppercase", color: C.textFaint,
              }}>
                <div>#</div>
                <div>Player</div>
                <div style={{ textAlign: "center" }}>Age</div>
                <div style={{ textAlign: "right" }}>GPR Points</div>
                <div style={{ textAlign: "center" }}>Events</div>
                <div style={{ textAlign: "center" }}>W-L</div>
                <div>Country</div>
              </div>

              {/* Rows */}
              {data.players.map((p, i) => (
                <div key={i} style={{
                  display: "grid", gridTemplateColumns: "50px 1fr 60px 100px 80px 80px 120px",
                  padding: "16px 20px", alignItems: "center",
                  borderBottom: i < data.players.length - 1 ? `1px solid ${C.borderFaint}` : "none",
                  background: i === 0 ? `${rc.main}08` : i % 2 === 0 ? "transparent" : "rgba(255,255,255,0.01)",
                  transition: "background 0.2s",
                }}>
                  <div style={{
                    fontFamily: "'DM Serif Display', serif", fontSize: 18,
                    color: i === 0 ? rc.main : i < 3 ? C.text : C.textMuted,
                    fontWeight: i < 3 ? 700 : 400,
                  }}>
                    {p.rank}
                  </div>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: 15, marginBottom: 1 }}>{p.name}</div>
                  </div>
                  <div style={{ textAlign: "center", fontSize: 13, color: C.textMuted }}>{p.age}</div>
                  <div style={{
                    textAlign: "right", fontFamily: "'DM Serif Display', serif", fontSize: 16,
                    color: i === 0 ? rc.main : i < 3 ? C.text : C.textMuted,
                  }}>
                    {p.pts.toLocaleString()}
                  </div>
                  <div style={{ textAlign: "center", fontSize: 13, color: C.textMuted }}>{p.events}</div>
                  <div style={{ textAlign: "center", fontSize: 13, color: C.textMuted }}>{p.matchWL}</div>
                  <div style={{ fontSize: 13, color: C.textMuted, display: "flex", alignItems: "center", gap: 6 }}>
                    <span>{p.flag}</span> {p.country}
                  </div>
                </div>
              ))}
            </div>

            {/* CTA */}
            <div style={{ textAlign: "center", marginTop: 40, marginBottom: 60 }}>
              <a href="https://pickleball.global/rankings" target="_blank" rel="noopener noreferrer" style={{
                display: "inline-flex", alignItems: "center", gap: 10,
                padding: "14px 32px", borderRadius: 8, border: `1px solid ${rc.border}`,
                fontSize: 13, fontWeight: 600, letterSpacing: 1.5, textTransform: "uppercase",
                color: rc.main, transition: "all 0.3s",
              }}>
                View Full Rankings on pickleball.global →
              </a>
              <p style={{ fontSize: 13, color: C.textFaint, marginTop: 16 }}>
                Rankings powered by GPR — based on 15 best event results during last 52 weeks.
              </p>
            </div>
          </>
        ) : (
          <div style={{ textAlign: "center", padding: "80px 20px" }}>
            <div style={{ fontFamily: "'DM Serif Display', serif", fontSize: 28, marginBottom: 12 }}>Coming Soon</div>
            <p style={{ color: C.textMuted }}>Doubles rankings will be available shortly.</p>
          </div>
        )}
      </div>

      {/* Footer */}
      <footer style={{
        padding: "40px 40px 20px", borderTop: `1px solid ${C.borderFaint}`, background: "#050806",
        textAlign: "center",
      }}>
        <div style={{ display: "flex", justifyContent: "center", gap: 32, marginBottom: 20, fontSize: 13, color: C.textMuted }}>
          <a href="/" style={{ transition: "color 0.3s" }}>Home</a>
          <a href="/rankings" style={{ color: rc.main }}>Rankings</a>
          <a href="/partners">Partners</a>
          <a href="https://pickleball.global" target="_blank" rel="noopener noreferrer">Register to Play</a>
        </div>
        <p style={{ fontSize: 12, color: C.textFaint }}>
          © 2026 <span style={{ color: C.gold }}>World Pickleball Championship Series</span>. Rankings data by pickleball.global GPR.
        </p>
      </footer>
    </div>
  );
}
