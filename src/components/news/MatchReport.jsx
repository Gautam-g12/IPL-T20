import React, { useState } from 'react';
import styled from 'styled-components';

const MatchReport = () => {
  // Match data with detailed reports
  const matches = [
    {
      id: 1,
      date: "May 28, 2025",
      day: "Tuesday",
      time: "19:30",
      matchNumber: "Final",
      team1: "Gujarat Titans",
      team2: "Rajasthan Royals",
      venue: "Narendra Modi Stadium, Ahmedabad",
      result: "Gujarat Titans won by 5 wickets",
      score: "RR 196/8 (20) | GT 197/5 (19.3)",
      motm: "Rashid Khan",
      report: {
        summary: "Gujarat Titans chased down Rajasthan Royals' 196 with 3 balls to spare to win their second IPL title. Rashid Khan's all-round performance (3/25 and 31* off 11 balls) proved decisive in the final over drama.",
        keyMoments: [
          "Yashasvi Jaiswal's blistering 68 off 35 balls set the foundation for RR",
          "Rashid Khan's crucial breakthroughs in the middle overs",
          "David Miller's 32* off 15 balls kept GT in the hunt",
          "Rashid Khan hitting two sixes in the final over to seal the victory"
        ],
        topPerformers: {
          batting: [
            { player: "Yashasvi Jaiswal", team: "RR", runs: 68, balls: 35, fours: 9, sixes: 2 },
            { player: "Sanju Samson", team: "RR", runs: 54, balls: 39, fours: 3, sixes: 3 },
            { player: "Shubman Gill", team: "GT", runs: 45, balls: 32, fours: 5, sixes: 1 },
            { player: "David Miller", team: "GT", runs: 32, balls: 15, fours: 2, sixes: 2 }
          ],
          bowling: [
            { player: "Rashid Khan", team: "GT", overs: 4, wickets: 3, runs: 25, economy: 6.25 },
            { player: "Trent Boult", team: "RR", overs: 4, wickets: 2, runs: 35, economy: 8.75 },
            { player: "Mohammed Shami", team: "GT", overs: 4, wickets: 1, runs: 42, economy: 10.5 },
            { player: "Ravichandran Ashwin", team: "RR", overs: 4, wickets: 1, runs: 38, economy: 9.5 }
          ]
        },
        scorecard: {
          rrInnings: {
            total: "196/8",
            overs: "20",
            batsmen: [
              { name: "Yashasvi Jaiswal", runs: 68, balls: 35, fours: 9, sixes: 2, dismissal: "c Shubman Gill b Rashid Khan" },
              { name: "Jos Buttler", runs: 11, balls: 12, fours: 1, sixes: 0, dismissal: "c Wriddhiman Saha b Mohammed Shami" },
              { name: "Sanju Samson", runs: 54, balls: 39, fours: 3, sixes: 3, dismissal: "c David Miller b Rashid Khan" },
              { name: "Shimron Hetmyer", runs: 12, balls: 10, fours: 1, sixes: 0, dismissal: "c Wriddhiman Saha b Mohammed Shami" },
              { name: "Dhruv Jurel", runs: 16, balls: 15, fours: 1, sixes: 1, dismissal: "not out" },
              { name: "Riyan Parag", runs: 15, balls: 11, fours: 1, sixes: 1, dismissal: "c David Miller b Rashid Khan" },
              { name: "Ravichandran Ashwin", runs: 2, balls: 5, fours: 0, sixes: 0, dismissal: "c David Miller b Rashid Khan" },
              { name: "Trent Boult", runs: 10, balls: 8, fours: 1, sixes: 0, dismissal: "c Wriddhiman Saha b Mohammed Shami" },
              { name: "Sandeep Sharma", runs: 5, balls: 4, fours: 1, sixes: 0, dismissal: "not out" },
              { name: "Prasidh Krishna", runs: 1, balls: 2, fours: 0, sixes: 0, dismissal: "not out" }
            ],
            bowlers: [
              { name: "Mohammed Shami", overs: 4, maidens: 0, runs: 42, wickets: 1, wides: 1, noBalls: 0 },
              { name: "Rashid Khan", overs: 4, maidens: 0, runs: 25, wickets: 3, wides: 0, noBalls: 0 },
              { name: "Mohit Sharma", overs: 4, maidens: 0, runs: 42, wickets: 1, wides: 2, noBalls: 0 },
              { name: "Noor Ahmad", overs: 4, maidens: 0, runs: 35, wickets: 2, wides: 1, noBalls: 0 },
              { name: "Rahul Tewatia", overs: 4, maidens: 0, runs: 52, wickets: 1, wides: 2, noBalls: 0 }
            ]
          },
          gtInnings: {
            total: "197/5",
            overs: "19.3",
            batsmen: [
              { name: "Wriddhiman Saha", runs: 9, balls: 8, fours: 1, sixes: 0, dismissal: "c Sanju Samson b Trent Boult" },
              { name: "Shubman Gill", runs: 45, balls: 32, fours: 5, sixes: 1, dismissal: "c Dhruv Jurel b Ravichandran Ashwin" },
              { name: "Sai Sudharsan", runs: 47, balls: 36, fours: 4, sixes: 2, dismissal: "c Riyan Parag b Trent Boult" },
              { name: "Hardik Pandya", runs: 11, balls: 8, fours: 1, sixes: 0, dismissal: "c Sanju Samson b Trent Boult" },
              { name: "David Miller", runs: 32, balls: 15, fours: 2, sixes: 2, dismissal: "not out" },
              { name: "Rahul Tewatia", runs: 22, balls: 14, fours: 1, sixes: 1, dismissal: "c Sanju Samson b Sandeep Sharma" },
              { name: "Rashid Khan", runs: 31, balls: 11, fours: 2, sixes: 2, dismissal: "not out" }
            ],
            bowlers: [
              { name: "Trent Boult", overs: 4, maidens: 0, runs: 35, wickets: 2, wides: 1, noBalls: 0 },
              { name: "Sandeep Sharma", overs: 3, maidens: 0, runs: 24, wickets: 1, wides: 0, noBalls: 0 },
              { name: "Ravichandran Ashwin", overs: 4, maidens: 0, runs: 38, wickets: 1, wides: 0, noBalls: 0 },
              { name: "Prasidh Krishna", overs: 4, maidens: 0, runs: 48, wickets: 0, wides: 2, noBalls: 0 },
              { name: "Riyan Parag", overs: 3.3, maidens: 0, runs: 52, wickets: 1, wides: 1, noBalls: 0 }
            ]
          }
        },
        highlights: "https://example.com/highlights/final",
        reportLink: "https://example.com/report/final"
      }
    },
    {
      id: 2,
      date: "May 26, 2025",
      day: "Sunday",
      time: "19:30",
      matchNumber: "Qualifier 2",
      team1: "Rajasthan Royals",
      team2: "Lucknow Super Giants",
      venue: "Narendra Modi Stadium, Ahmedabad",
      result: "Rajasthan Royals won by 4 wickets",
      score: "LSG 154/8 (20) | RR 155/6 (19.4)",
      motm: "Jos Buttler",
      report: {
        summary: "Rajasthan Royals chased down Lucknow Super Giants' 154 with 4 wickets and 6 balls to spare to qualify for the final. Jos Buttler's captain's knock of 70* off 48 balls anchored the chase.",
        keyMoments: [
          "LSG's middle-order collapse after a good start",
          "Yuzvendra Chahal's crucial breakthroughs in the middle overs",
          "Jos Buttler and Dhruv Jurel's partnership of 78 runs",
          "Buttler finishing the match with a boundary"
        ],
        topPerformers: {
          batting: [
            { player: "Jos Buttler", team: "RR", runs: 70, balls: 48, fours: 5, sixes: 3 },
            { player: "Dhruv Jurel", team: "RR", runs: 52, balls: 34, fours: 4, sixes: 2 },
            { player: "Quinton de Kock", team: "LSG", runs: 46, balls: 32, fours: 4, sixes: 2 },
            { player: "Deepak Hooda", team: "LSG", runs: 32, balls: 24, fours: 2, sixes: 1 }
          ],
          bowling: [
            { player: "Yuzvendra Chahal", team: "RR", overs: 4, wickets: 2, runs: 28, economy: 7.0 },
            { player: "Trent Boult", team: "RR", overs: 4, wickets: 1, runs: 32, economy: 8.0 },
            { player: "Ravi Bishnoi", team: "RR", overs: 4, wickets: 2, runs: 35, economy: 8.75 },
            { player: "Rashid Khan", team: "LSG", overs: 4, wickets: 1, runs: 30, economy: 7.5 }
          ]
        },
        scorecard: {
          lsgInnings: {
            total: "154/8",
            overs: "20",
            batsmen: [
              { name: "Quinton de Kock", runs: 46, balls: 32, fours: 4, sixes: 2, dismissal: "c Sanju Samson b Trent Boult" },
              { name: "Kyle Mayers", runs: 12, balls: 10, fours: 1, sixes: 0, dismissal: "c Dhruv Jurel b Yuzvendra Chahal" },
              { name: "Deepak Hooda", runs: 32, balls: 24, fours: 2, sixes: 1, dismissal: "c Jos Buttler b Trent Boult" },
              { name: "Nicholas Pooran", runs: 19, balls: 14, fours: 1, sixes: 1, dismissal: "c Sanju Samson b Yuzvendra Chahal" },
              { name: "Marcus Stoinis", runs: 15, balls: 15, fours: 1, sixes: 0, dismissal: "c Dhruv Jurel b Trent Boult" },
              { name: "Krunal Pandya", runs: 8, balls: 9, fours: 0, sixes: 0, dismissal: "c Jos Buttler b Ravi Bishnoi" },
              { name: "Ayush Badoni", runs: 10, balls: 12, fours: 1, sixes: 0, dismissal: "c Dhruv Jurel b Yuzvendra Chahal" },
              { name: "Rashid Khan", runs: 8, balls: 7, fours: 0, sixes: 0, dismissal: "not out" },
              { name: "Ravi Bishnoi", runs: 2, balls: 3, fours: 0, sixes: 0, dismissal: "not out" },
              { name: "Mohsin Khan", runs: 0, balls: 1, fours: 0, sixes: 0, dismissal: "not out" }
            ],
            bowlers: [
              { name: "Trent Boult", overs: 4, maidens: 0, runs: 32, wickets: 1, wides: 1, noBalls: 0 },
              { name: "Sandeep Sharma", overs: 4, maidens: 0, runs: 35, wickets: 0, wides: 1, noBalls: 0 },
              { name: "Yuzvendra Chahal", overs: 4, maidens: 0, runs: 28, wickets: 2, wides: 0, noBalls: 0 },
              { name: "Ravi Bishnoi", overs: 4, maidens: 0, runs: 35, wickets: 2, wides: 0, noBalls: 0 },
              { name: "Avesh Khan", overs: 4, maidens: 0, runs: 24, wickets: 3, wides: 1, noBalls: 0 }
            ]
          },
          rrInnings: {
            total: "155/6",
            overs: "19.4",
            batsmen: [
              { name: "Yashasvi Jaiswal", runs: 12, balls: 10, fours: 2, sixes: 0, dismissal: "c Quinton de Kock b Mohsin Khan" },
              { name: "Jos Buttler", runs: 70, balls: 48, fours: 5, sixes: 3, dismissal: "not out" },
              { name: "Sanju Samson", runs: 4, balls: 7, fours: 0, sixes: 0, dismissal: "c Quinton de Kock b Mohsin Khan" },
              { name: "Shimron Hetmyer", runs: 8, balls: 7, fours: 1, sixes: 0, dismissal: "c Deepak Hooda b Yuzvendra Chahal" },
              { name: "Dhruv Jurel", runs: 52, balls: 34, fours: 4, sixes: 2, dismissal: "c Marcus Stoinis b Avesh Khan" },
              { name: "Riyan Parag", runs: 2, balls: 5, fours: 0, sixes: 0, dismissal: "c Marcus Stoinis b Avesh Khan" },
              { name: "Ravichandran Ashwin", runs: 2, balls: 4, fours: 0, sixes: 0, dismissal: "c Quinton de Kock b Mohsin Khan" }
            ],
            bowlers: [
              { name: "Mohsin Khan", overs: 4, maidens: 0, runs: 18, wickets: 3, wides: 0, noBalls: 0 },
              { name: "Ravi Bishnoi", overs: 4, maidens: 0, runs: 35, wickets: 2, wides: 0, noBalls: 0 },
              { name: "Rashid Khan", overs: 4, maidens: 0, runs: 30, wickets: 1, wides: 0, noBalls: 0 },
              { name: "Avesh Khan", overs: 4, maidens: 0, runs: 24, wickets: 3, wides: 1, noBalls: 0 },
              { name: "Yuzvendra Chahal", overs: 3.4, maidens: 0, runs: 28, wickets: 2, wides: 0, noBalls: 0 }
            ]
          }
        },
        highlights: "https://example.com/highlights/q2",
        reportLink: "https://example.com/report/q2"
      }
    },
    {
      id: 3,
      date: "May 24, 2025",
      day: "Friday",
      time: "19:30",
      matchNumber: "Eliminator",
      team1: "Lucknow Super Giants",
      team2: "Royal Challengers Bangalore",
      venue: "MA Chidambaram Stadium, Chennai",
      result: "Lucknow Super Giants won by 14 runs",
      score: "LSG 182/6 (20) | RCB 168/8 (20)",
      motm: "Marcus Stoinis",
      report: {
        summary: "Lucknow Super Giants posted a competitive 182/6 and then restricted Royal Challengers Bangalore to 168/8 to win by 14 runs and keep their playoff hopes alive. Marcus Stoinis' all-round performance (89* off 47 balls and 1/16) was the difference.",
        keyMoments: [
          "Quinton de Kock and Marcus Stoinis' opening partnership of 89 runs",
          "Stoinis' aggressive batting in the middle overs",
          "Faf du Plessis and Virat Kohli's partnership of 65 runs",
          "LSG bowlers' disciplined effort in the death overs"
        ],
        topPerformers: {
          batting: [
            { player: "Marcus Stoinis", team: "LSG", runs: 89, balls: 47, fours: 6, sixes: 5 },
            { player: "Quinton de Kock", team: "LSG", runs: 45, balls: 32, fours: 4, sixes: 2 },
            { player: "Faf du Plessis", team: "RCB", runs: 55, balls: 44, fours: 4, sixes: 2 },
            { player: "Virat Kohli", team: "RCB", runs: 42, balls: 38, fours: 3, sixes: 1 }
          ],
          bowling: [
            { player: "Marcus Stoinis", team: "LSG", overs: 4, wickets: 1, runs: 16, economy: 4.0 },
            { player: "Mohsin Khan", team: "LSG", overs: 4, wickets: 2, runs: 28, economy: 7.0 },
            { player: "Mohammed Siraj", team: "RCB", overs: 4, wickets: 1, runs: 35, economy: 8.75 },
            { player: "Glenn Maxwell", team: "RCB", overs: 4, wickets: 2, runs: 32, economy: 8.0 }
          ]
        },
        scorecard: {
          lsgInnings: {
            total: "182/6",
            overs: "20",
            batsmen: [
              { name: "Quinton de Kock", runs: 45, balls: 32, fours: 4, sixes: 2, dismissal: "c Virat Kohli b Mohammed Siraj" },
              { name: "Kyle Mayers", runs: 8, balls: 7, fours: 1, sixes: 0, dismissal: "c Virat Kohli b Mohammed Siraj" },
              { name: "Marcus Stoinis", runs: 89, balls: 47, fours: 6, sixes: 5, dismissal: "not out" },
              { name: "Deepak Hooda", runs: 7, balls: 10, fours: 0, sixes: 0, dismissal: "c Faf du Plessis b Glenn Maxwell" },
              { name: "Nicholas Pooran", runs: 19, balls: 14, fours: 1, sixes: 1, dismissal: "c Virat Kohli b Mohammed Siraj" },
              { name: "Krunal Pandya", runs: 5, balls: 7, fours: 0, sixes: 0, dismissal: "c Faf du Plessis b Glenn Maxwell" },
              { name: "Ayush Badoni", runs: 6, balls: 5, fours: 0, sixes: 0, dismissal: "c Virat Kohli b Mohammed Siraj" },
              { name: "Ravi Bishnoi", runs: 2, balls: 3, fours: 0, sixes: 0, dismissal: "not out" },
              { name: "Mohsin Khan", runs: 0, balls: 1, fours: 0, sixes: 0, dismissal: "not out" },
              { name: "Yash Thakur", runs: 0, balls: 1, fours: 0, sixes: 0, dismissal: "not out" }
            ],
            bowlers: [
              { name: "Mohammed Siraj", overs: 4, maidens: 0, runs: 35, wickets: 1, wides: 1, noBalls: 0 },
              { name: "Glenn Maxwell", overs: 4, maidens: 0, runs: 32, wickets: 2, wides: 0, noBalls: 0 },
              { name: "Karn Sharma", overs: 4, maidens: 0, runs: 38, wickets: 1, wides: 0, noBalls: 0 },
              { name: "Harshal Patel", overs: 4, maidens: 0, runs: 42, wickets: 1, wides: 2, noBalls: 0 },
              { name: "Vyshak Vijaykumar", overs: 4, maidens: 0, runs: 35, wickets: 1, wides: 1, noBalls: 0 }
            ]
          },
          rcbInnings: {
            total: "168/8",
            overs: "20",
            batsmen: [
              { name: "Virat Kohli", runs: 42, balls: 38, fours: 3, sixes: 1, dismissal: "c Ayush Badoni b Mohsin Khan" },
              { name: "Faf du Plessis", runs: 55, balls: 44, fours: 4, sixes: 2, dismissal: "c Deepak Hooda b Marcus Stoinis" },
              { name: "Will Jacks", runs: 15, balls: 12, fours: 1, sixes: 1, dismissal: "c Nicholas Pooran b Mohsin Khan" },
              { name: "Rajat Patidar", runs: 12, balls: 10, fours: 1, sixes: 0, dismissal: "c Nicholas Pooran b Ravi Bishnoi" },
              { name: "Glenn Maxwell", runs: 18, balls: 15, fours: 1, sixes: 1, dismissal: "c Ayush Badoni b Mohsin Khan" },
              { name: "Dinesh Karthik", runs: 11, balls: 8, fours: 1, sixes: 0, dismissal: "c Nicholas Pooran b Ravi Bishnoi" },
              { name: "Swapnil Singh", runs: 8, balls: 6, fours: 1, sixes: 0, dismissal: "c Quinton de Kock b Vyshak Vijaykumar" },
              { name: "Karn Sharma", runs: 4, balls: 6, fours: 0, sixes: 0, dismissal: "not out" },
              { name: "Mohammed Siraj", runs: 2, balls: 3, fours: 0, sixes: 0, dismissal: "not out" },
              { name: "Vyshak Vijaykumar", runs: 1, balls: 2, fours: 0, sixes: 0, dismissal: "not out" }
            ],
            bowlers: [
              { name: "Mohsin Khan", overs: 4, maidens: 0, runs: 28, wickets: 2, wides: 0, noBalls: 0 },
              { name: "Ravi Bishnoi", overs: 4, maidens: 0, runs: 35, wickets: 2, wides: 0, noBalls: 0 },
              { name: "Marcus Stoinis", overs: 4, maidens: 0, runs: 16, wickets: 1, wides: 0, noBalls: 0 },
              { name: "Yash Thakur", overs: 4, maidens: 0, runs: 42, wickets: 1, wides: 1, noBalls: 0 },
              { name: "Krunal Pandya", overs: 4, maidens: 0, runs: 47, wickets: 4, wides: 1, noBalls: 0 }
            ]
          }
        },
        highlights: "https://example.com/highlights/eliminator",
        reportLink: "https://example.com/report/eliminator"
      }
    },
    {
      id: 4,
      date: "May 23, 2025",
      day: "Thursday",
      time: "19:30",
      matchNumber: "Qualifier 1",
      team1: "Gujarat Titans",
      team2: "Rajasthan Royals",
      venue: "Narendra Modi Stadium, Ahmedabad",
      result: "Gujarat Titans won by 6 wickets",
      score: "RR 188/6 (20) | GT 189/4 (19.1)",
      motm: "Shubman Gill",
      report: {
        summary: "Gujarat Titans chased down Rajasthan Royals' 188 with 5 balls to spare to qualify directly for the final. Shubman Gill's masterful 94 off 51 balls set up the chase, supported by David Miller's quickfire 36* off 15 balls.",
        keyMoments: [
          "Sanju Samson and Yashasvi Jaiswal's opening partnership of 87 runs",
          "Shubman Gill's elegant 94 including 7 fours and 4 sixes",
          "David Miller's cameo in the death overs",
          "Rashid Khan hitting the winning boundary"
        ],
        topPerformers: {
          batting: [
            { player: "Shubman Gill", team: "GT", runs: 94, balls: 51, fours: 7, sixes: 4 },
            { player: "David Miller", team: "GT", runs: 36, balls: 15, fours: 2, sixes: 2 },
            { player: "Sanju Samson", team: "RR", runs: 68, balls: 38, fours: 6, sixes: 3 },
            { player: "Yashasvi Jaiswal", team: "RR", runs: 45, balls: 29, fours: 5, sixes: 2 }
          ],
          bowling: [
            { player: "Rashid Khan", team: "GT", overs: 4, wickets: 1, runs: 32, economy: 8.0 },
            { player: "Mohammed Shami", team: "GT", overs: 4, wickets: 2, runs: 38, economy: 9.5 },
            { name: "Trent Boult", team: "RR", overs: 4, wickets: 1, runs: 35, economy: 8.75 },
            { name: "Sandeep Sharma", team: "RR", overs: 4, wickets: 1, runs: 42, economy: 10.5 }
          ]
        },
        scorecard: {
          rrInnings: {
            total: "188/6",
            overs: "20",
            batsmen: [
              { name: "Yashasvi Jaiswal", runs: 45, balls: 29, fours: 5, sixes: 2, dismissal: "c Wriddhiman Saha b Mohammed Shami" },
              { name: "Sanju Samson", runs: 68, balls: 38, fours: 6, sixes: 3, dismissal: "c David Miller b Rashid Khan" },
              { name: "Jos Buttler", runs: 11, balls: 12, fours: 1, sixes: 0, dismissal: "c Wriddhiman Saha b Mohammed Shami" },
              { name: "Shimron Hetmyer", runs: 22, balls: 18, fours: 1, sixes: 1, dismissal: "c David Miller b Rashid Khan" },
              { name: "Dhruv Jurel", runs: 16, balls: 15, fours: 1, sixes: 0, dismissal: "not out" },
              { name: "Riyan Parag", runs: 15, balls: 11, fours: 1, sixes: 1, dismissal: "c Wriddhiman Saha b Mohammed Shami" },
              { name: "Ravichandran Ashwin", runs: 5, balls: 5, fours: 0, sixes: 0, dismissal: "c David Miller b Rashid Khan" },
              { name: "Trent Boult", runs: 5, balls: 6, fours: 0, sixes: 0, dismissal: "not out" },
              { name: "Sandeep Sharma", runs: 0, balls: 1, fours: 0, sixes: 0, dismissal: "not out" },
              { name: "Prasidh Krishna", runs: 1, balls: 2, fours: 0, sixes: 0, dismissal: "not out" }
            ],
            bowlers: [
              { name: "Mohammed Shami", overs: 4, maidens: 0, runs: 38, wickets: 2, wides: 1, noBalls: 0 },
              { name: "Rashid Khan", overs: 4, maidens: 0, runs: 32, wickets: 1, wides: 0, noBalls: 0 },
              { name: "Mohit Sharma", overs: 4, maidens: 0, runs: 42, wickets: 1, wides: 2, noBalls: 0 },
              { name: "Noor Ahmad", overs: 4, maidens: 0, runs: 35, wickets: 1, wides: 1, noBalls: 0 },
              { name: "Rahul Tewatia", overs: 4, maidens: 0, runs: 41, wickets: 1, wides: 2, noBalls: 0 }
            ]
          },
          gtInnings: {
            total: "189/4",
            overs: "19.1",
            batsmen: [
              { name: "Wriddhiman Saha", runs: 9, balls: 8, fours: 1, sixes: 0, dismissal: "c Sanju Samson b Trent Boult" },
              { name: "Shubman Gill", runs: 94, balls: 51, fours: 7, sixes: 4, dismissal: "c Dhruv Jurel b Ravichandran Ashwin" },
              { name: "Sai Sudharsan", runs: 32, balls: 28, fours: 3, sixes: 1, dismissal: "c Riyan Parag b Trent Boult" },
              { name: "Hardik Pandya", runs: 11, balls: 8, fours: 1, sixes: 0, dismissal: "c Sanju Samson b Trent Boult" },
              { name: "David Miller", runs: 36, balls: 15, fours: 2, sixes: 2, dismissal: "not out" },
              { name: "Rahul Tewatia", runs: 5, balls: 7, fours: 0, sixes: 0, dismissal: "c Sanju Samson b Sandeep Sharma" },
              { name: "Rashid Khan", runs: 1, balls: 2, fours: 0, sixes: 0, dismissal: "not out" }
            ],
            bowlers: [
              { name: "Trent Boult", overs: 4, maidens: 0, runs: 35, wickets: 2, wides: 1, noBalls: 0 },
              { name: "Sandeep Sharma", overs: 3, maidens: 0, runs: 24, wickets: 1, wides: 0, noBalls: 0 },
              { name: "Ravichandran Ashwin", overs: 4, maidens: 0, runs: 38, wickets: 1, wides: 0, noBalls: 0 },
              { name: "Prasidh Krishna", overs: 4, maidens: 0, runs: 48, wickets: 0, wides: 2, noBalls: 0 },
              { name: "Riyan Parag", overs: 3.1, maidens: 0, runs: 44, wickets: 0, wides: 1, noBalls: 0 }
            ]
          }
        },
        highlights: "url=https://www.hotstar.com/in/sports/cricket/tournaments/indian-premier-league",
        reportLink: "https://example.com/report/q1"
      }
    }
  ];

  // State for selected match
  const [selectedMatch, setSelectedMatch] = useState(matches[0]);
  const [activeTab, setActiveTab] = useState('summary');

  // Handle match selection
  const handleMatchSelect = (match) => {
    setSelectedMatch(match);
    setActiveTab('summary');
  };

  return (
    <MatchReportContainer>
      <HeroSection>
        <HeroContent>
          <HeroTitle>IPL 2025 Match Reports</HeroTitle>
          <HeroSubtitle>Detailed Analysis of Every Match</HeroSubtitle>
          <HeroDescription>
            Comprehensive match reports with scores, key moments, and player performances
          </HeroDescription>
        </HeroContent>
      </HeroSection>

      <Section>
        <SectionTitle>Select a Match</SectionTitle>
        <MatchSelector>
          {matches.map(match => (
            <MatchCard 
              key={match.id}
              active={selectedMatch.id === match.id}
              onClick={() => handleMatchSelect(match)}
            >
              <MatchNumber>{match.matchNumber}</MatchNumber>
              <MatchTeams>
                <TeamName>{match.team1}</TeamName>
                <VS>VS</VS>
                <TeamName>{match.team2}</TeamName>
              </MatchTeams>
              <MatchDate>{match.date} | {match.time}</MatchDate>
              <MatchResult>{match.result}</MatchResult>
            </MatchCard>
          ))}
        </MatchSelector>
      </Section>

      <Section>
        <MatchDetailHeader>
          <MatchInfo>
            <MatchTitle>{selectedMatch.matchNumber}</MatchTitle>
            <MatchSubtitle>{selectedMatch.team1} vs {selectedMatch.team2}</MatchSubtitle>
            <MatchMeta>
              <MatchVenue>{selectedMatch.venue}</MatchVenue>
              <MatchDateTime>{selectedMatch.date} | {selectedMatch.time} IST</MatchDateTime>
            </MatchMeta>
          </MatchInfo>
          <MatchResultHighlight>{selectedMatch.result}</MatchResultHighlight>
          <MOTM>Man of the Match: {selectedMatch.motm}</MOTM>
        </MatchDetailHeader>

        <MatchDetailContent>
          <TabsContainer>
            <TabButtons>
              <TabButton 
                active={activeTab === 'summary'} 
                onClick={() => setActiveTab('summary')}
              >
                Summary
              </TabButton>
              <TabButton 
                active={activeTab === 'scorecard'} 
                onClick={() => setActiveTab('scorecard')}
              >
                Scorecard
              </TabButton>
            </TabButtons>

            <TabContent>
              {activeTab === 'summary' && (
                <SummaryTab>
                  <MatchSummary>{selectedMatch.report.summary}</MatchSummary>
                  
                  <KeyMoments>
                    <SectionTitle>Key Moments</SectionTitle>
                    <MomentsList>
                      {selectedMatch.report.keyMoments.map((moment, index) => (
                        <MomentItem key={index}>
                          <MomentNumber>{index + 1}</MomentNumber>
                          <MomentText>{moment}</MomentText>
                        </MomentItem>
                      ))}
                    </MomentsList>
                  </KeyMoments>

                  <TopPerformers>
                    <SectionTitle>Top Performers</SectionTitle>
                    <PerformersGrid>
                      <PerformerCard>
                        <PerformerTitle>Batting</PerformerTitle>
                        <PerformerList>
                          {selectedMatch.report.topPerformers.batting.map((player, index) => (
                            <PerformerItem key={index}>
                              <PerformerName>{player.player}</PerformerName>
                              <PerformerTeam>{player.team}</PerformerTeam>
                              <PerformerStats>{player.runs} ({player.balls})</PerformerStats>
                              <PerformerDetails>
                                <span>{player.fours}x4</span>
                                <span>{player.sixes}x6</span>
                              </PerformerDetails>
                            </PerformerItem>
                          ))}
                        </PerformerList>
                      </PerformerCard>
                      
                      <PerformerCard>
                        <PerformerTitle>Bowling</PerformerTitle>
                        <PerformerList>
                          {selectedMatch.report.topPerformers.bowling.map((player, index) => (
                            <PerformerItem key={index}>
                              <PerformerName>{player.player}</PerformerName>
                              <PerformerTeam>{player.team}</PerformerTeam>
                              <PerformerStats>{player.wickets}/{player.runs}</PerformerStats>
                              <PerformerDetails>
                                <span>{player.overs} overs</span>
                                <span>Econ: {player.economy}</span>
                              </PerformerDetails>
                            </PerformerItem>
                          ))}
                        </PerformerList>
                      </PerformerCard>
                    </PerformersGrid>
                  </TopPerformers>

                  <MatchLinks>
                    <LinkButton href={"https://www.hotstar.com/in/sports/cricket/tournaments/indian-premier-league"} target="_blank">
                      Watch Highlights
                    </LinkButton>
                    <LinkButton href={"https://crex.com/series/1PD/indian-premier-league-2025"} target="_blank">
                      Full Report
                    </LinkButton>
                  </MatchLinks>
                </SummaryTab>
              )}

              {activeTab === 'scorecard' && (
                <ScorecardTab>
                  <InningsCard>
                    <InningsHeader>
                      <InningsTitle>{selectedMatch.team2} Innings</InningsTitle>
                      <InningsScore>{selectedMatch.report.scorecard[Object.keys(selectedMatch.report.scorecard)[0]].total}</InningsScore>
                    </InningsHeader>
                    
                    <ScorecardTable>
                      <thead>
                        <tr>
                          <th>Batsman</th>
                          <th>Dismissal</th>
                          <th>R</th>
                          <th>B</th>
                          <th>4s</th>
                          <th>6s</th>
                        </tr>
                      </thead>
                      <tbody>
                        {selectedMatch.report.scorecard[Object.keys(selectedMatch.report.scorecard)[0]].batsmen.map((batsman, index) => (
                          <tr key={index}>
                            <td className="batsman-name">{batsman.name}</td>
                            <td className="dismissal">{batsman.dismissal}</td>
                            <td>{batsman.runs}</td>
                            <td>{batsman.balls}</td>
                            <td>{batsman.fours}</td>
                            <td>{batsman.sixes}</td>
                          </tr>
                        ))}
                      </tbody>
                    </ScorecardTable>
                    
                    <BowlingSection>
                      <BowlingTitle>Bowling</BowlingTitle>
                      <BowlingTable>
                        <thead>
                          <tr>
                            <th>Bowler</th>
                            <th>O</th>
                            <th>M</th>
                            <th>R</th>
                            <th>W</th>
                            <th>WD</th>
                            <th>NB</th>
                          </tr>
                        </thead>
                        <tbody>
                          {selectedMatch.report.scorecard[Object.keys(selectedMatch.report.scorecard)[0]].bowlers.map((bowler, index) => (
                            <tr key={index}>
                              <td className="bowler-name">{bowler.name}</td>
                              <td>{bowler.overs}</td>
                              <td>{bowler.maidens}</td>
                              <td>{bowler.runs}</td>
                              <td>{bowler.wickets}</td>
                              <td>{bowler.wides}</td>
                              <td>{bowler.noBalls}</td>
                            </tr>
                          ))}
                        </tbody>
                      </BowlingTable>
                    </BowlingSection>
                  </InningsCard>
                  
                  <InningsCard>
                    <InningsHeader>
                      <InningsTitle>{selectedMatch.team1} Innings</InningsTitle>
                      <InningsScore>{selectedMatch.report.scorecard[Object.keys(selectedMatch.report.scorecard)[1]].total}</InningsScore>
                    </InningsHeader>
                    
                    <ScorecardTable>
                      <thead>
                        <tr>
                          <th>Batsman</th>
                          <th>Dismissal</th>
                          <th>R</th>
                          <th>B</th>
                          <th>4s</th>
                          <th>6s</th>
                        </tr>
                      </thead>
                      <tbody>
                        {selectedMatch.report.scorecard[Object.keys(selectedMatch.report.scorecard)[1]].batsmen.map((batsman, index) => (
                          <tr key={index}>
                            <td className="batsman-name">{batsman.name}</td>
                            <td className="dismissal">{batsman.dismissal}</td>
                            <td>{batsman.runs}</td>
                            <td>{batsman.balls}</td>
                            <td>{batsman.fours}</td>
                            <td>{batsman.sixes}</td>
                          </tr>
                        ))}
                      </tbody>
                    </ScorecardTable>
                    
                    <BowlingSection>
                      <BowlingTitle>Bowling</BowlingTitle>
                      <BowlingTable>
                        <thead>
                          <tr>
                            <th>Bowler</th>
                            <th>O</th>
                            <th>M</th>
                            <th>R</th>
                            <th>W</th>
                            <th>WD</th>
                            <th>NB</th>
                          </tr>
                        </thead>
                        <tbody>
                          {selectedMatch.report.scorecard[Object.keys(selectedMatch.report.scorecard)[1]].bowlers.map((bowler, index) => (
                            <tr key={index}>
                              <td className="bowler-name">{bowler.name}</td>
                              <td>{bowler.overs}</td>
                              <td>{bowler.maidens}</td>
                              <td>{bowler.runs}</td>
                              <td>{bowler.wickets}</td>
                              <td>{bowler.wides}</td>
                              <td>{bowler.noBalls}</td>
                            </tr>
                          ))}
                        </tbody>
                      </BowlingTable>
                    </BowlingSection>
                  </InningsCard>
                </ScorecardTab>
              )}
            </TabContent>
          </TabsContainer>
        </MatchDetailContent>
      </Section>
    </MatchReportContainer>
  );
};

const MatchReportContainer = styled.div`
  background-color: #f8f9fa;
  min-height: 100vh;
`;

const HeroSection = styled.div`
  background: linear-gradient(to right, #004c93, #003670);
  color: white;
  padding: 80px 20px;
  text-align: center;
`;

const HeroContent = styled.div`
  max-width: 800px;
  margin: 0 auto;
`;

const HeroTitle = styled.h1`
  font-size: 3.5rem;
  margin-bottom: 15px;
  font-weight: 700;
`;

const HeroSubtitle = styled.p`
  font-size: 1.8rem;
  margin-bottom: 20px;
  opacity: 0.9;
`;

const HeroDescription = styled.p`
  font-size: 1.2rem;
  opacity: 0.8;
  max-width: 600px;
  margin: 0 auto;
`;

const Section = styled.div`
  padding: 60px 20px;
  max-width: 1200px;
  margin: 0 auto;
`;

const SectionTitle = styled.h2`
  font-size: 2.5rem;
  color: #004c93;
  margin-bottom: 40px;
  text-align: center;
  position: relative;
  
  &:after {
    content: '';
    position: absolute;
    bottom: -15px;
    left: 50%;
    transform: translateX(-50%);
    width: 100px;
    height: 4px;
    background-color: #ffcc00;
  }
`;

const MatchSelector = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 20px;
  margin-bottom: 60px;
`;

const MatchCard = styled.div`
  background-color: white;
  border-radius: 10px;
  padding: 20px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  cursor: pointer;
  transition: all 0.3s ease;
  border-left: 5px solid ${props => props.active ? '#ffcc00' : '#004c93'};
  
  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 8px 20px rgba(0, 0, 0, 0.15);
  }
`;

const MatchNumber = styled.div`
  font-size: 0.9rem;
  color: #666;
  margin-bottom: 10px;
`;

const MatchTeams = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 15px;
`;

const TeamName = styled.div`
  font-weight: 600;
  color: #333;
`;

const VS = styled.div`
  font-weight: bold;
  color: #666;
  margin: 0 10px;
`;

const MatchDate = styled.div`
  font-size: 0.9rem;
  color: #666;
  margin-bottom: 10px;
`;

const MatchResult = styled.div`
  font-weight: 600;
  color: #004c93;
`;

const MatchDetailHeader = styled.div`
  background-color: white;
  border-radius: 15px;
  padding: 30px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  margin-bottom: 30px;
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
`;

const MatchInfo = styled.div`
  flex: 1;
  min-width: 300px;
`;

const MatchTitle = styled.div`
  font-size: 2rem;
  font-weight: 700;
  color: #004c93;
  margin-bottom: 10px;
`;

const MatchSubtitle = styled.div`
  font-size: 1.5rem;
  color: #333;
  margin-bottom: 15px;
`;

const MatchMeta = styled.div`
  display: flex;
  flex-direction: column;
  gap: 5px;
  color: #666;
`;

const MatchVenue = styled.div``;

const MatchDateTime = styled.div``;

const MatchResultHighlight = styled.div`
  font-size: 1.2rem;
  font-weight: 600;
  color: #28a745;
  margin: 15px 0;
`;

const MOTM = styled.div`
  font-size: 1rem;
  color: #333;
  background-color: #f0f0f0;
  padding: 10px 15px;
  border-radius: 20px;
  display: inline-block;
`;

const MatchDetailContent = styled.div`
  background-color: white;
  border-radius: 15px;
  overflow: hidden;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
`;

const TabsContainer = styled.div``;

const TabButtons = styled.div`
  display: flex;
  border-bottom: 1px solid #eee;
`;

const TabButton = styled.button`
  flex: 1;
  padding: 15px 20px;
  background: none;
  border: none;
  font-size: 1rem;
  font-weight: 500;
  color: ${props => props.active ? '#004c93' : '#666'};
  cursor: pointer;
  transition: all 0.3s ease;
  border-bottom: 3px solid ${props => props.active ? '#ffcc00' : 'transparent'};
  
  &:hover {
    background-color: #f8f9fa;
  }
`;

const TabContent = styled.div`
  padding: 30px;
`;

const SummaryTab = styled.div``;

const MatchSummary = styled.p`
  font-size: 1.1rem;
  line-height: 1.6;
  color: #333;
  margin-bottom: 30px;
`;

const KeyMoments = styled.div`
  margin-bottom: 40px;
`;

const MomentsList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 15px;
`;

const MomentItem = styled.div`
  display: flex;
  align-items: flex-start;
`;

const MomentNumber = styled.div`
  width: 30px;
  height: 30px;
  background-color: #004c93;
  color: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold;
  margin-right: 15px;
  flex-shrink: 0;
`;

const MomentText = styled.div`
  color: #333;
  line-height: 1.5;
`;

const TopPerformers = styled.div``;

const PerformersGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 30px;
`;

const PerformerCard = styled.div`
  background-color: #f8f9fa;
  border-radius: 10px;
  padding: 20px;
`;

const PerformerTitle = styled.div`
  font-size: 1.2rem;
  font-weight: 600;
  color: #004c93;
  margin-bottom: 15px;
  text-align: center;
`;

const PerformerList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 15px;
`;

const PerformerItem = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const PerformerName = styled.div`
  font-weight: 600;
  color: #333;
`;

const PerformerTeam = styled.div`
  font-size: 0.9rem;
  color: #666;
`;

const PerformerStats = styled.div`
  font-weight: 600;
  color: #004c93;
`;

const PerformerDetails = styled.div`
  display: flex;
  gap: 10px;
  font-size: 0.9rem;
  color: #666;
`;

const MatchLinks = styled.div`
  display: flex;
  gap: 20px;
  justify-content: center;
  margin-top: 30px;
`;

const LinkButton = styled.a`
  background-color: #004c93;
  color: white;
  padding: 12px 25px;
  border-radius: 5px;
  text-decoration: none;
  font-size: 1rem;
  font-weight: 500;
  transition: background-color 0.3s ease;
  
  &:hover {
    background-color: #003670;
  }
`;

const ScorecardTab = styled.div`
  display: flex;
  flex-direction: column;
  gap: 30px;
`;

const InningsCard = styled.div`
  background-color: #f8f9fa;
  border-radius: 10px;
  overflow: hidden;
`;

const InningsHeader = styled.div`
  background-color: #004c93;
  color: white;
  padding: 15px 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const InningsTitle = styled.div`
  font-size: 1.2rem;
  font-weight: 600;
`;

const InningsScore = styled.div`
  font-size: 1.1rem;
  font-weight: 500;
`;

const ScorecardTable = styled.table`
  width: 100%;
  border-collapse: collapse;
  
  th {
    background-color: #e9ecef;
    padding: 12px 15px;
    text-align: left;
    font-weight: 600;
    color: #333;
  }
  
  td {
    padding: 12px 15px;
    border-bottom: 1px solid #dee2e6;
  }
  
  tr:last-child td {
    border-bottom: none;
  }
  
  .batsman-name {
    font-weight: 600;
    color: #333;
  }
  
  .dismissal {
    color: #666;
    font-size: 0.9rem;
  }
`;

const BowlingSection = styled.div`
  padding: 20px;
`;

const BowlingTitle = styled.div`
  font-size: 1.1rem;
  font-weight: 600;
  color: #004c93;
  margin-bottom: 15px;
`;

const BowlingTable = styled.table`
  width: 100%;
  border-collapse: collapse;
  
  th {
    background-color: #e9ecef;
    padding: 12px 15px;
    text-align: left;
    font-weight: 600;
    color: #333;
  }
  
  td {
    padding: 12px 15px;
    border-bottom: 1px solid #dee2e6;
  }
  
  tr:last-child td {
    border-bottom: none;
  }
  
  .bowler-name {
    font-weight: 600;
    color: #333;
  }
`;

export default MatchReport;