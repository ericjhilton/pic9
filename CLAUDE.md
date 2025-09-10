# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This repository contains a complete web app that allows users to write and read messages using a custom encoding called 'pic9'. Pic9 is a binary encoding system where each symbol is represented by exactly 9 bits, displayed in a 3x3 visual matrix (first 3 bits = top row, middle 3 bits = middle row, last 3 bits = bottom row).

The app supports 55 unique symbols including:
- 26 lowercase letters (a-z)
- 10 digits (0-9) 
- 1 space character
- 13 punctuation marks (. ? ! , @ $ % ' + - = > <)
- 5 common phrases ("i love you", "where are you?", "how are you?", "thank you", "you're welcome")

Capital letters are automatically converted to lowercase. The visual grid displays 1s as blue squares and 0s as white squares.

## App Features

The web app automatically detects input type and operates in two modes:

### Write Mode (Text → Pic9)
- Enter regular text, punctuation, or phrases
- App encodes each symbol/phrase into 9-bit pic9 format
- Output displays one 9-bit code per line
- Phrases like "thank you" are encoded as single symbols

### Read Mode (Pic9 → Text) 
- Enter 9-bit binary strings (one per line)
- App decodes back to original text
- Supports all 55 symbols and phrases

### Interactive Features
- **Visual 3x3 Grid**: Shows pic9 pattern with 1s as blue squares, 0s as white
- **Dictionary Reference**: Always-visible clickable legend of all symbols
- **Real-time Updates**: Grid updates when highlighting output lines
- **Phrase Support**: Intelligent phrase detection for common expressions


 
## File Structure

- `index.html`: Main web application interface
- `script.js`: Core application logic with embedded dictionary (55 symbols)
- `styles.css`: Complete styling for interface and visual grid
- `dictionary.csv`: Reference CSV file with all symbol mappings
- `CLAUDE.md`: Project documentation and development guidance

### Dictionary Contents (55 total symbols):
- **Letters**: a-z (26 symbols)
- **Digits**: 0-9 (10 symbols)
- **Space**: represented as 000000000
- **Punctuation**: . ? ! , @ $ % ' + - = > < (13 symbols)
- **Phrases**: "i love you", "where are you?", "how are you?", "thank you", "you're welcome" (5 phrases)

## Technical Implementation

### Encoding Logic
- **Phrase Detection**: Longest-match-first algorithm detects complete phrases before individual characters
- **Case Handling**: All input converted to lowercase for consistent mapping
- **Unique Patterns**: All 55 binary patterns are verified unique (no duplicates)

### Visual Design
- Mathematical symbols (+, -, =, <, >) designed to resemble their shapes in 3x3 grid
- Punctuation patterns chosen for visual clarity
- Blue (#3498db) used for 1s, white/light gray for 0s

### Dictionary Management
- Primary dictionary embedded in JavaScript (no CORS issues)
- CSV file maintained for reference and external tools
- Sorted display: letters → numbers → space → punctuation → phrases

## Development Notes
- App works offline (no server required)
- All patterns manually designed and verified for uniqueness
- Phrase encoding enables efficient communication
- Visual patterns make symbols memorable and recognizable