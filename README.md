# scraping-master

[![npm version](https://badge.fury.io/js/scraping-master.svg)](https://badge.fury.io/js/scraping-master)

An awesome package that makes scraping easy.

`scraping-master` provides a simple, high-level API to control a headless browser, built on top of Puppeteer. It simplifies common web scraping tasks like navigation, interaction, and data extraction.

## Features

-   Easy browser initialization and cleanup.
-   Simplified navigation and page interactions.
-   Helpers for common tasks like login, clicking, and typing.
-   Static class-based API for convenience.

## Installation

Install the package using npm:

```bash
npm install scraping-master
```

## Usage

Here is a basic example of how to use `scraping-master` to navigate to a page and get its title.

```javascript
const Browser = require('scraping-master');

async function main() {
    try {
        // Initialize the browser
        await Browser.init();

        // Navigate to a URL
        await Browser.goto('https://example.com');

        // Get the page title
        const pageTitle = await Browser.title();
        console.log(`Page Title: ${pageTitle}`);

        // Take a screenshot
        await Browser.screenshot({ path: 'example.png' });

        if(Browser.canExit()) setTimeout(() => process.exit(0), 10000);
    } catch (error) {
        console.error('An error occurred:', error);
    } finally {
        // Close the browser
        await Browser.close();
    }
}

main();
```

## API Reference

All methods are static and should be called on the `Browser` class.

### `Browser.init()`

Initializes and launches the browser instance. This must be called before any other browser operations.

### `Browser.goto(url)`

Navigates the browser to the specified URL.

-   `url` (string): The URL to navigate to.

### `Browser.close()`

Closes the browser instance and cleans up resources.

### `Browser.login(fields, submitButton)`

Automates a login form.

-   `fields` (Array<Object>): An array of objects, each with a `selector` and `value`.
-   `submitButton` (Object): An object with a `selector` for the submit button.

### `Browser.click(selector, [options])`

Clicks an element matching the selector.

-   `selector` (string): The selector for the element to click.
-   `options` (Object): Optional Puppeteer click options.

### `Browser.type(selector, text, [options])`

Types text into an element matching the selector.

-   `selector` (string): The selector for the input element.
-   `text` (string): The text to type.
-   `options` (Object): Optional Puppeteer typing options.

### `Browser.getText(selector)`

Retrieves the trimmed text content of an element.

-   `selector` (string): The selector for the element.

### `Browser.screenshot(options)`

Takes a screenshot of the page.

-   `options` (Object): Puppeteer screenshot options.

### `Browser.evaluate(fn, ...args)`

Executes a function in the browser context.

-   `fn` (Function): The function to execute.
-   `...args`: Arguments to pass to the function.

### `Browser.waitForSelector(selector, options)`

Waits for an element matching the selector to appear on the page.

-   `selector` (string): The selector to wait for.
-   `options` (Object): Optional Puppeteer waiting options.

... and many more methods wrapping the Puppeteer API.

## License

This project is licensed under the MIT License.