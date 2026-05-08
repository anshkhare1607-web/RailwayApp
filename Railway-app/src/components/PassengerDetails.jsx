import React, { useState, useContext, useEffect } from 'react';
import { TrainContext } from '../context/TrainContext.jsx';
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import '../styles/PassengerDetails.scss';

export default function PassengerDetails({ goBack, finish }) {
    const { selectedTrain } = useContext(TrainContext);
    const [passengers, setPassengers] = useState([]);
    const [contact, setContact] = useState({ phone: '9876543210', email: 'ansh.khare@gmail.com' });

    const { data: savedPassengers = [], isLoading } = useQuery({
        queryKey: ['savedPassengers'],
        queryFn: () => axios.get("http://localhost:3001/savedPassengers").then(res => res.data)
    });

    useEffect(() => {
        if (savedPassengers.length > 0 && passengers.length === 0) {
            setPassengers(savedPassengers);
        }
    }, [savedPassengers]);

    if (!selectedTrain) {
        return (
            <div style={{ color: 'white', textAlign: 'center', marginTop: '50px' }}>
                <h2>No train selected.</h2>
                <button onClick={goBack} className="back-btn">Go Back</button>
            </div>
        );
    }

    const pricePerSeat = Math.min(...Object.values(selectedTrain.fares));
    const totalAmount = passengers.length * pricePerSeat;

    const handleAddPassenger = () => {
        if (passengers.length < 6) {
            setPassengers([...passengers, { name: '', age: '', gender: '', berthPreference: '', mealPreference: '' }]);
        }
    };

    const handleRemovePassenger = (index) => {
        setPassengers(passengers.filter((_, i) => i !== index));
    };

    const handlePassengerChange = (index, field, value) => {
        const updated = [...passengers];
        updated[index][field] = value;
        setPassengers(updated);
    };

    return (
        <div className="passenger-details-page">
            <div className="main-card">
                
                <div className="train-info-header">
                    <div className="info-left">
                        <h3>{selectedTrain.trainNumber} - {selectedTrain.trainName}</h3>
                        <p>
                            {selectedTrain.departureTime} ({selectedTrain.departureStation}) → {selectedTrain.arrivalTime} ({selectedTrain.arrivalStation}) • {selectedTrain.date} | {selectedTrain.initialClass}
                        </p>
                    </div>
                    <button className="details-btn" onClick={goBack}>Change</button>
                </div>

                <div className="section-header">
                    <div>
                        <h2>Passenger Details</h2>
                        <p>Add up to 6 passengers</p>
                    </div>
                    <span className="edit-link">Edit</span>
                </div>

                <div className="passenger-list">
                    {passengers.map((p, index) => (
                        <div key={index} className="passenger-card">
                            <div className="card-header">
                                <h4>{index + 1}. <input type="text" value={p.name} onChange={(e) => handlePassengerChange(index, 'name', e.target.value)} placeholder="Passenger Name" className="name-input" /></h4>
                                <button className="delete-btn" onClick={() => handleRemovePassenger(index)}>🗑️</button>
                            </div>
                            
                            <div className="form-grid">
                                <div className="input-group">
                                    <label>Age</label>
                                    <input type="number" value={p.age} onChange={(e) => handlePassengerChange(index, 'age', e.target.value)} placeholder="Age" />
                                </div>
                                <div className="input-group">
                                    <label>Gender</label>
                                    <select value={p.gender} onChange={(e) => handlePassengerChange(index, 'gender', e.target.value)}>
                                        <option value="">Select</option>
                                        <option value="Male">Male</option>
                                        <option value="Female">Female</option>
                                        <option value="Transgender">Transgender</option>
                                    </select>
                                </div>
                                <div className="input-group">
                                    <label>Berth Preference</label>
                                    <select value={p.berthPreference} onChange={(e) => handlePassengerChange(index, 'berthPreference', e.target.value)}>
                                        <option value="">No Preference</option>
                                        <option value="Lower Berth">Lower Berth</option>
                                        <option value="Middle Berth">Middle Berth</option>
                                        <option value="Upper Berth">Upper Berth</option>
                                        <option value="Side Lower">Side Lower</option>
                                        <option value="Side Upper">Side Upper</option>
                                    </select>
                                </div>
                                <div className="input-group">
                                    <label>Meal Preference</label>
                                    <select value={p.mealPreference} onChange={(e) => handlePassengerChange(index, 'mealPreference', e.target.value)}>
                                        <option value="No Preference">No Preference</option>
                                        <option value="Veg">Veg</option>
                                        <option value="Non-Veg">Non-Veg</option>
                                    </select>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {passengers.length < 6 && (
                    <button className="add-passenger-btn" onClick={handleAddPassenger}>
                        + Add Passenger
                    </button>
                )}

                <div className="contact-details-section">
                    <h2>Contact Details</h2>
                    <div className="form-grid contact-grid">
                        <div className="input-group">
                            <label>Phone Number</label>
                            <input type="text" value={contact.phone} onChange={(e) => setContact({...contact, phone: e.target.value})} />
                        </div>
                        <div className="input-group">
                            <label>Email</label>
                            <input type="email" value={contact.email} onChange={(e) => setContact({...contact, email: e.target.value})} />
                        </div>
                    </div>
                </div>
            </div>

            <div className="bottom-summary">
                <div className="summary-info">
                    <p className="details">Total Amount</p>
                    <h2 className="price">₹ {totalAmount.toLocaleString('en-IN')}</h2>
                </div>
                
                <div className="summary-action">
                    <button className="continue-btn" disabled={passengers.length === 0} onClick={finish}>
                        Proceed to Pay
                    </button>
                </div>
            </div>
        </div>
    );
}