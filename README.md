# Railway Booking Application

A modern web application for booking train tickets, built with React and Vite. The application provides a streamlined user experience for searching trains, selecting seats, and completing bookings.

## Features

- Train search by origin, destination, date, and class
- View available trains with filtering options (price, time, class)
- Interactive seat selection with visual coach layout
- Passenger details management (up to 6 passengers)
- Responsive design with modern UI

## Technologies Used

- **Frontend**: React 19, Vite
- **Styling**: Sass
- **State Management**: React Context, TanStack React Query
- **HTTP Client**: Axios
- **UI Components**: rc-slider for range filters
- **Development**: ESLint for code quality


## Usage

1. **Search Trains**: Enter origin, destination, journey date, and preferred class
2. **Select Train**: Browse available trains and apply filters for price, departure time, or class
3. **Choose Seats**: Select your preferred coach and seats from the visual layout
4. **Enter Details**: Provide passenger information and contact details
5. **Complete Booking**: Confirm the booking to finalize the reservation

## API

The application uses a mock API served by json-server on port 3001. The API endpoints include:
- `GET /trains` - Retrieve available trains
- `GET /savedPassengers` - Retrieve saved passenger information

