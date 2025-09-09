import { useState, useEffect } from "react";
import axios from "axios";

interface Product {
  id: number;
  title: string;
}

export default function SearchComponent() {
  const [query, setQuery] = useState<string>("");
  const [results, setResults] = useState<Product[]>([]);
  const [debouncedQuery, setDebouncedQuery] = useState<string>("");

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedQuery(query);
    }, 300);

    return () => clearTimeout(handler);
  }, [query]);

  useEffect(() => {
    if (!debouncedQuery) {
      setResults([]);
      return;
    }

    const fetchResults = async () => {
      try {
        const res = await axios.get(
          `https://michael-test.com/products/search?q=${debouncedQuery}`
        );
        setResults(res.data.products || []);
      } catch (error) {
        console.error("Error fetching results:", error);
      }
    };

    fetchResults();
  }, [debouncedQuery]);

  return (
    <div className="w-full max-w-lg p-6 bg-white rounded-2xl shadow-lg">
      <h1 className="text-xl font-semibold mb-4"> Search items....</h1>

      <input
        type="text"
        className="w-full p-2 border rounded-lg shadow-sm focus:ring-2 focus:ring-blue-400"
        placeholder="Type to search..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      <ul className="mt-4 space-y-2">
        {results.length > 0 ? (
          results.map((item) => (
            <li
              key={item.id}
              className="p-2 border rounded shadow-sm bg-gray-50 hover:bg-gray-100"
            >
              {item.title}
            </li>
          ))
        ) : (
          debouncedQuery && (
            <p className="text-gray-500 italic">No results found</p>
          )
        )}
      </ul>
    </div>
  );
}
