import React, { useState, useEffect } from "react";

const QuoteBox = () => {
    const quotes = [
        {
            quote: "In the middle of difficulty lies opportunity.",
            author: "Albert Einstein"
        },
        {
            quote: "Success is where preparation and opportunity meet.",
            author: "Bobby Unser"
        },
        {
            quote: "Don't watch the clock; do what it does. Keep going.",
            author: "Sam Levenson"
        },
    ];

    const [quote, setQuote] = useState("");
    const [author, setAuthor] = useState("");

    const getQuote = () => {
        const randomInd = Math.floor(Math.random * quotes.length);
        const random = quotes[randomInd];

        setQuote(random.quote);
        setAuthor(random.author);
    };

    useEffect(() => {
        getQuote();
    }, []);

    return (
        <div className="quote-box">
            <h1>Random Quote </h1>
            <h2 className="quote">“{quote}”</h2>
            <p className="author">– {author}</p>
            <button onClick={getQuote}>New Quote</button>
        </div>
    );
};

export default QuoteBox;
