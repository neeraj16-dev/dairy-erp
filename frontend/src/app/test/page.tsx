"use client";

import { useEffect, useState } from "react";

export default function TestPage() {
    const [data, setData] = useState([]);

    useEffect(() => {
        fetch("http://localhost:8080/api/test")
            .then(res => res.json())
            .then(data => setData(data));
    }, []);

    return (
        <div>
            <h1>Test API Data</h1>

            {data.map((item: any) => (
                <div key={item.id}>
                    <p><b>{item.name}</b></p>
                    <p>{item.message}</p>
                </div>
            ))}
        </div>
    );
}