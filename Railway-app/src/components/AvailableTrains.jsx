import React, { useState, useContext } from "react";
import { TrainContext } from "../context/TrainContext.jsx";
import { useQuery } from '@tanstack/react-query';
import axios from "axios";
import Slider from 'rc-slider';
import 'rc-slider/assets/index.css';
import '../styles/AvailableTrains.scss';

const primaryColor = '#6366f1';

export default function AvailableTrains({ goBack, goToSeats }) {
    const { setSelectedTrain } = useContext(TrainContext); 

    const { data: trains = [], isLoading, isError } = useQuery({
        queryKey: ['trains'],
        queryFn: () => axios.get("http://localhost:3001/trains").then(res => res.data)
    });

    const [sortOption, setSortOption] = useState("Departure (Earliest)");
    const [priceRange, setPriceRange] = useState([0, 4000]);
    const [timeRange, setTimeRange] = useState([0, 24]);

    if (isLoading) return <div className="loading-state">Loading trains...</div>;
    if (isError) return <div className="error-state">Error fetching data. Is your json-server running?</div>;

    return (
        <div className="available-trains-page">
            <aside className="filters-sidebar">
                <button className="back-btn" onClick={goBack}>
                    ← Back to Search
                </button>

                <div className="filter-header">
                    <h3>Filters</h3>
                    <button className="reset-btn" onClick={() => {
                        setPriceRange([0, 4000]);
                        setTimeRange([0, 24]);
                        setSortOption("Departure (Earliest)");
                    }}>Reset</button>
                </div>

                <div className="filter-group">
                    <h4>Class</h4>
                    <label className="checkbox-label"><input type="checkbox" defaultChecked /> All Classes</label>
                    <label className="checkbox-label"><input type="checkbox" defaultChecked /> 1A</label>
                    <label className="checkbox-label"><input type="checkbox" defaultChecked /> 2A</label>
                    <label className="checkbox-label"><input type="checkbox" defaultChecked /> 3A</label>
                    <label className="checkbox-label"><input type="checkbox" defaultChecked /> SL</label>
                </div>

                <div className="filter-group">
                    <h4>Departure Time</h4>
                    <Slider
                        range min={0} max={24} value={timeRange}
                        onChange={(val) => setTimeRange(val)}
                        styles={{
                            track: { backgroundColor: primaryColor },
                            handle: { borderColor: primaryColor, backgroundColor: primaryColor },
                            rail: { backgroundColor: '#2e364f' }
                        }}
                    />
                    <p className="slider-value">
                        {String(timeRange[0]).padStart(2, '0')}:00 - {String(timeRange[1]).padStart(2, '0')}:00
                    </p>
                </div>

                <div className="filter-group">
                    <h4>Price Range</h4>
                    <Slider
                        range min={0} max={4000} step={100} value={priceRange}
                        onChange={(val) => setPriceRange(val)}
                        styles={{
                            track: { backgroundColor: primaryColor },
                            handle: { borderColor: primaryColor, backgroundColor: primaryColor },
                            rail: { backgroundColor: '#2e364f' }
                        }}
                    />
                    <p className="slider-value">₹ {priceRange[0]} - ₹ {priceRange[1]}</p>
                </div>

                <div className="filter-group">
                    <h4>Train Type</h4>
                    <label className="checkbox-label"><input type="checkbox" /> Express</label>
                    <label className="checkbox-label"><input type="checkbox" /> Superfast</label>
                    <label className="checkbox-label"><input type="checkbox" /> Duronto</label>
                </div>
            </aside>

            <main className="train-list-container">
                <header className="list-header">
                    <h3>Found {trains.length} trains</h3>
                    <div className="sort-by">
                        <label>Sort by:</label>
                        <select value={sortOption} onChange={(e) => setSortOption(e.target.value)}>
                            <option>Departure (Earliest)</option>
                            <option>Departure (Latest)</option>
                            <option>Price (Lowest)</option>
                            <option>Price (Highest)</option>
                        </select>
                    </div>
                </header>

                <div className="train-cards-list">
                    {trains.map(train => (
                        <div key={train.id} className="train-card">
                            <div className="card-top">
                                <span className="train-number">{train.trainNumber}</span>
                                <span className="train-name">{train.trainName}</span>
                                <div className="rating">⭐ {train.rating.toFixed(1)}</div>
                            </div>
                            
                            <div className="card-middle">
                                <div className="time-block departure">
                                    <span className="time">{train.departureTime}</span>
                                    <span className="station">{train.departureStation}</span>
                                </div>
                                <div className="duration-block">
                                    <span className="duration">{train.duration}</span>
                                    <span className="details">
                                        <span className="days">{train.daysOfWeek.join(' ')}</span> | 
                                        <span className="date">{train.date}</span> | 
                                        <span className="class">{train.initialClass}</span>
                                    </span>
                                </div>
                                <div className="time-block arrival">
                                    <span className="time">{train.arrivalTime}</span>
                                    <span className="station">{train.arrivalStation}</span>
                                </div>
                            </div>

                            <div className="card-bottom">
                                <div className="fares">
                                    {Object.entries(train.fares).map(([className, fare]) => (
                                        <span key={className} className="fare-tag">{className} ₹{fare.toLocaleString('en-IN')}</span>
                                    ))}
                                </div>
                                <button 
                                    className="view-seats-btn" 
                                    onClick={() => {
                                        setSelectedTrain(train); 
                                        goToSeats();
                                    }}
                                >
                                    View Seats
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </main>
        </div>
    );
}