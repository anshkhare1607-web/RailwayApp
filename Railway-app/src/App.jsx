import React, { useState } from "react";
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { TrainProvider } from './context/TrainContext.jsx';
import Header from './components/Header.jsx'; 
import FindTrains from './components/FindTrains.jsx';
import AvailableTrains from "./components/AvailableTrains.jsx";
import SeatSelection from "./components/SeatSelection.jsx";
import PassengerDetails from "./components/PassengerDetails.jsx"; 
import './App.scss'; 

const queryClient = new QueryClient();

function App() {
  const [currentPage, setCurrentPage] = useState("home");
  
  return (
    <QueryClientProvider client={queryClient}> 
      <TrainProvider> 
        <div>
          <Header /> 
          
          <div className="app-container">
            {currentPage === 'home' && <FindTrains goToTrains={() => setCurrentPage('trains')} />}
            {currentPage === 'trains' && <AvailableTrains goBack={() => setCurrentPage('home')} goToSeats={() => setCurrentPage('seats')} />}
            {currentPage === 'seats' && <SeatSelection goBack={() => setCurrentPage('trains')} goToDetails={() => setCurrentPage('details')} />}
            {currentPage === 'details' && <PassengerDetails goBack={() => setCurrentPage('seats')} finish={() => { alert("booking successfull"); setCurrentPage('home') }} />}  
          </div>
        </div>
      </TrainProvider>
    </QueryClientProvider>
  );
}

export default App;