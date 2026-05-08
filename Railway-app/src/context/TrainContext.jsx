import React, { createContext, useState } from 'react';

export const TrainContext = createContext();

export function TrainProvider({ children }) {
    const [selectedTrain, setSelectedTrain] = useState(null);

    return (
        <TrainContext.Provider value={{ selectedTrain, setSelectedTrain }}>
            {children}
        </TrainContext.Provider>
    );
}