import '../styles/FindTrain.scss';

export default function FindTrains({ goToTrains }) {
    function handleSubmit(e) {
        e.preventDefault();
        goToTrains();
    }

    return (
        <>
            <div className="page-container">
                <div className="hero-section">
                    <h1 className="main-title">Book Trains.<br /><span className="highlight">Travel Easy.</span></h1>
                    <p className="subtitle">Search, compare and book your train tickets<br />in just a few clicks.</p>
                </div>

                <form onSubmit={handleSubmit} className="find-form">
                    <div className="form-row">
                        <div className="input-group">
                            <label>From</label>
                            <input type="text" placeholder="New Delhi (NDLS)" />
                        </div>
                        <div className="swap-icon">⇅</div>
                        <div className="input-group">
                            <label>To</label>
                            <input type="text" placeholder="Mumbai (BCT)" />
                        </div>
                    </div>

                    <div className="form-row">
                        <div className="input-group">
                            <label>Journey Date</label>
                            <input type="date" defaultValue="2024-05-25" />
                        </div>
                        <div className="input-group">
                            <label>Class</label>
                            <select>
                                <option value="all">All Classes</option>
                                <option value="tatkal">Tatkal</option>
                                <option value="premium">Premium Tatkal</option>
                                <option value="senior">Senior Citizen</option>
                                <option value="general">General</option>
                            </select>
                        </div>
                    </div>

                    <button type="submit" className="search-btn">🔍 Search Trains</button>
                </form>

                <div className="routes-section">
                    <div>
                        <div>
                            <div className="routes-header">
                                <h3>Popular Routes</h3>
                                <p>View All</p>
                            </div>
                        </div>
                    </div>
                    <div className="routes-body">
                        <div className="routes">
                            <h3>Delhi ↔️ Mumbai</h3>
                            <p>15 Trains</p>
                        </div>
                        <div className="routes">
                            <h3>Delhi ↔️ Mumbai</h3>
                            <p>15 Trains</p>
                        </div>
                        <div className="routes">
                            <h3>Delhi ↔️ Mumbai</h3>
                            <p>15 Trains</p>
                        </div>
                        <div className="routes">
                            <h3>Delhi ↔️ Mumbai</h3>
                            <p>15 Trains</p>
                        </div>
                    </div>
                </div>
            </div>
            <footer className="footer">
                <div>
                    <h3>🛡️Secure Booking </h3>
                    <p>Your data is safe with us</p>
                </div>
                <div>
                    <h3>⚡Instant Confirmation</h3>
                    <p>Get Confirmed Tickets Instantly</p>
                </div>
                <div>
                    <h3>📞 24/7 Support</h3>
                    <p>We're here to help you</p>
                </div>
            </footer>
        </>
    );
}