// import { useEffect,useState } from "react";

// function useCurrencyinfo(currency){
//     const [data, setdata] = useState({})
//     useEffect(() => {

//         fetch(`https://cdn.jsdelivr.net/gh/fawazahmed0/currency-api@2024-05-20/v1/currencies/usd.json`)
//         .then((res) => res.json())
//         .then((res) => setdata(res['usd']))

//         // .then((res) => setdata(res[currency]))
//         console.log(data);
        
//     },[currency])
//     console.log(data);
//     return data  
// }

// export default useCurrencyinfo;


import { useEffect, useState } from "react";

function useCurrencyinfo(currency) {
    const [data, setData] = useState({});
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        setLoading(true);
        setError(null);

        // Using a working currency API
        fetch(`https://api.exchangerate-api.com/v4/latest/${currency}`)
            .then((res) => {
                // Check if response is ok before parsing JSON
                if (!res.ok) {
                    throw new Error(`HTTP error! status: ${res.status}`);
                }
                return res.json();
            })
            .then((res) => {
                setData(res.rates || {});
                setLoading(false);
            })
            .catch((err) => {
                console.error('Currency API Error:', err);
                setError(err.message);
                setLoading(false);
                // Set fallback data or empty object
                setData({});
            });
    }, [currency]);

    return { data, loading, error };
}

export default useCurrencyinfo;

// Alternative: Using a more reliable API with fallback
function useCurrencyinfoAlternative(currency = 'USD') {
    const [data, setData] = useState({});
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        setLoading(true);
        setError(null);

        // Try multiple endpoints for better reliability
        const tryFetch = async () => {
            const endpoints = [
                `https://api.exchangerate-api.com/v4/latest/${currency}`,
                `https://api.fixer.io/latest?base=${currency}`, // Requires API key for production
                // Fallback to static data if APIs fail
            ];

            for (const endpoint of endpoints) {
                try {
                    const response = await fetch(endpoint);
                    
                    if (!response.ok) {
                        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
                    }
                    
                    const result = await response.json();
                    setData(result.rates || {});
                    setLoading(false);
                    return; // Success, exit the loop
                } catch (err) {
                    console.warn(`Failed to fetch from ${endpoint}:`, err.message);
                    continue; // Try next endpoint
                }
            }
            
            // If all endpoints fail
            throw new Error('All currency API endpoints failed');
        };

        tryFetch().catch((err) => {
            setError(err.message);
            setLoading(false);
            // Set some fallback exchange rates
            setData({
                EUR: 0.85,
                GBP: 0.73,
                JPY: 110,
                INR: 75,
                // Add more fallback rates as needed
            });
        });
    }, [currency]);

    return { data, loading, error };
}


