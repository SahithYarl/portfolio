# Stock tracker in Python

Final assignment in my master's program at the University of Denver, June 2022. I wrote it on my own.

The program asks for a file of daily stock prices, saves the prices in a SQLite database, works out the average and standard deviation for each stock with pandas, and draws the closing prices over time.

![Closing price of eight stocks](stock-prices.svg)

## Files

- `Week_10_Assignment.py`: the main program. Start here.
- `GUI.py`: the window that asks for the price file.
- `StockW10.py`: the class that holds one stock and its prices.
- `createTable.py`: makes the database tables and adds the rows.
- `stock-prices.svg`: the result for eight stocks and 2,855 daily prices, redrawn from the program's database.

## Good to know

- The code is from June 2022. I changed one thing since: the sample investor's contact details are now plain placeholders.
- It was written for pandas 1. It uses `DataFrame.append`, which pandas 2 removed.
- The price file isn't here. The program reads a JSON list with Symbol, Date, Open, High, Low, Close and Volume.
