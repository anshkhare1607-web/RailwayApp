import React, { useState, useContext } from 'react';
import { TrainContext } from '../context/TrainContext.jsx';
import '../styles/SeatSelection.scss';

export default function SeatSelection({ goBack, goToDetails }) {
    const { selectedTrain } = useContext(TrainContext);

    const coaches = ['A1', 'A2', 'A3', 'B1', 'B2', 'B3', 'B4'];
    const [activeCoach, setActiveCoach] = useState('A1');
    const [selectedSeats, setSelectedSeats] = useState([]);

    if (!selectedTrain) {
        return (
            <div style={{color: 'white', textAlign: 'center', marginTop: '50px'}}>
                <h2>No train selected.</h2>
                <button onClick={goBack} style={{padding: '10px 20px', cursor: 'pointer'}}>Go Back to Search</button>
            </div>
        );
    }

    const pricePerSeat = Math.min(...Object.values(selectedTrain.fares));
    const bookedSeats = [4, 12, 17, 23, 28]; 

    const toggleSeat = (seatNo) => {
        if (bookedSeats.includes(seatNo)) return;
        if (selectedSeats.includes(seatNo)) {
            setSelectedSeats(selectedSeats.filter(s => s !== seatNo));
        } else {
            setSelectedSeats([...selectedSeats, seatNo]);
        }
    };

    const renderRow = (rowNum) => {
        const start = rowNum * 6;
        const leftSeats = [start + 1, start + 2, start + 3];
        const rightSeats = [start + 4, start + 5, start + 6];

        return (
            <div key={rowNum} className="seat-row">
                <div className="seat-group">
                    {leftSeats.map(seat => renderSeat(seat))}
                </div>
                <div className="aisle"></div>
                <div className="seat-group">
                    {rightSeats.map(seat => renderSeat(seat))}
                </div>
            </div>
        );
    };

    const renderSeat = (seatNo) => {
        if (seatNo > 30) return null;
        
        let statusClass = 'available';
        if (bookedSeats.includes(seatNo)) statusClass = 'booked';
        if (selectedSeats.includes(seatNo)) statusClass = 'selected';

        return (
            <div
                key={seatNo}
                className={`seat ${statusClass}`}
                onClick={() => toggleSeat(seatNo)}
            >
                {seatNo}
            </div>
        );
    };

    return (
        <div className="seat-selection-page">
            <button className="back-btn" onClick={goBack}>
                ← Back to Trains
            </button>

            <div className="seat-card">
                <div className="train-info-header">
                    <div className="info-left">
                        <h3>{selectedTrain.trainNumber} - {selectedTrain.trainName}</h3>
                        <p>
                            {selectedTrain.departureTime} ({selectedTrain.departureStation}) → {selectedTrain.arrivalTime} ({selectedTrain.arrivalStation}) • {selectedTrain.date} | {selectedTrain.initialClass}
                        </p>
                    </div>
                    <button className="details-btn">Train Details</button>
                </div>

                <div className="coach-selection">
                    <span className="label">Coach</span>
                    <div className="coach-tabs">
                        {coaches.map(c => (
                            <button
                                key={c}
                                className={`coach-tab ${activeCoach === c ? 'active' : ''}`}
                                onClick={() => setActiveCoach(c)}
                            >
                                {c}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="seat-map-header">
                    <span className="coach-title">Coach {activeCoach}</span>
                    <div className="legend">
                        <span className="legend-item">
                            <span className="dot available"></span> Available
                        </span>
                        <span className="legend-item">
                            <span className="dot selected"></span> Selected
                        </span>
                        <span className="legend-item">
                            <span className="dot booked"></span> Booked
                        </span>
                    </div>
                </div>

                <div className="seat-grid">
                    <div className="grid-headers">
                        <div className="side-headers">
                            <span>Lower</span><span>Middle</span><span>Upper</span>
                        </div>
                        <div className="aisle-header">Aisle</div>
                        <div className="side-headers">
                            <span>Upper</span><span>Middle</span><span>Lower</span>
                        </div>
                    </div>

                    <div className="grid-body">
                        {[0, 1, 2, 3, 4].map(row => renderRow(row))}
                    </div>
                </div>
            </div>

            <div className="bottom-summary">
                <div className="summary-info">
                    <h3 className="title">Selected Seats</h3>
                    {selectedSeats.length > 0 ? (
                        <p className="details">
                            {activeCoach} - {selectedSeats.sort((a,b) => a-b).join(', ')} <br/>
                            <span className="count">{selectedSeats.length} Seats</span>
                        </p>
                    ) : (
                        <p className="details">No seats selected</p>
                    )}
                </div>
                
                <div className="summary-action">
                    <h2 className="price">₹ {(selectedSeats.length * pricePerSeat).toLocaleString('en-IN')}</h2>
                    <button
                        className="continue-btn"
                        disabled={selectedSeats.length === 0}
                        onClick={goToDetails}
                    >
                        Continue
                    </button>
                </div>
            </div>
        </div>
    );
}