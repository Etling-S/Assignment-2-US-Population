# US Population Data Web Page


- Created a web page (`index.html`) that fetches US population data.
- Data is retrieved from the following API endpoint:
  [Data USA API](https://api.datausa.io/tesseract/data.jsonrecords?cube=acs_yg_total_population_5&measures=Population&drilldowns=Year)
- The JavaScript uses an IIFE (Immediately Invoked Function Expression) to fetch, parse, and display the data in a table.
- The HTML table is sorted and styled for readability.

---

## **Files in this Repository**

| File Name       | Description                                          |
|-----------------|------------------------------------------------------|
| index.html      | Main HTML page for displaying population data       |
| script.js       | JavaScript file using IIFE to fetch API data       |
| style.css       | Styling for the HTML page                            |
| screenshot1.png | Screenshot of the final page layout                 |

---

## How It Works
1. The page loads.
2. JavaScript (inside an IIFE) calls the API.
3. The JSON response is parsed.
4. The data is sorted by Year.
5. The data is displayed in a formatted HTML table.

## API Endpoint
https://api.datausa.io/tesseract/data.jsonrecords?cube=acs_yg_total_population_5&measures=Population&drilldowns=Year

## Screenshot
![US Population Table](Screenshot1.png)

## **How to Run**

1. Clone this repository:
   ```bash
   git clone https://github.com/Etling-S/Assignment-2-US-Population.git