# Syncing State with LocalStorage using a Custom Hook

## Overview

This project demonstrates how to create a custom React Hook called `useLocalStorage`.

The hook works like React's `useState`, but it also saves the value to the browser's localStorage. This allows data such as user preferences to stay saved even after the page is refreshed.

## Features

- Custom React Hook called `useLocalStorage`
- Saves state values to localStorage
- Loads saved values when the page opens
- Dark mode toggle that stays saved after refresh
- Username input that stays saved after refresh
- Error handling for localStorage read/write issues

## Technologies Used

- React
- Vite
- JavaScript
- CSS
- localStorage API

## Installation

```bash
git clone <repository-url>
cd local-storage-hook-app
npm install
npm run dev