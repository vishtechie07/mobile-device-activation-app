# Retail Mobile Activation & Management System

A comprehensive web application built for retail store employees to streamline mobile phone activations, device upgrades, and customer account management. This system consolidates complex carrier processes into a single, intuitive interface that handles everything from new line activations to device trade-ins.

## What This System Does

Think of this as the tool that retail employees use when helping customers get new phones or upgrade existing ones. It handles the entire workflow - from checking customer eligibility and running credit checks to selecting devices, choosing plans, and processing the activation through carrier systems.

The application is designed with retail employees in mind, featuring a touch-friendly interface that works great on tablets and desktop computers. It eliminates the need to juggle multiple carrier websites and provides a consistent experience regardless of which mobile provider the customer chooses.

## Architecture Overview

This is a full-stack application with a clear separation of concerns:

- **Backend API**: Java-based REST services that handle business logic and carrier integrations
- **Frontend Interface**: Modern web application built with TypeScript and Tailwind CSS
- **Database**: PostgreSQL for persistent storage of customer data, activations, and inventory
- **Security**: JWT-based authentication with role-based access control

## Project Structure

```
mobile-activation-app/
├── backend/                    # Spring Boot application
│   ├── src/main/java/
│   │   ├── com/retail/mobileactivation/
│   │   │   ├── controller/     # REST API endpoints
│   │   │   ├── service/        # Business logic layer
│   │   │   ├── repository/     # Data access layer
│   │   │   ├── entity/         # JPA entities
│   │   │   ├── dto/            # Data transfer objects
│   │   │   ├── security/       # Authentication & authorization
│   │   │   └── config/         # Application configuration
│   │   └── resources/
│   │       └── application.yml # Configuration properties
│   └── pom.xml                 # Maven dependencies
├── frontend/                   # Web application
│   ├── src/
│   │   ├── views/              # Page components
│   │   ├── services/           # API communication
│   │   ├── utils/              # Helper functions
│   │   └── style.css           # Custom Tailwind styles
│   ├── package.json            # Node.js dependencies
│   ├── tailwind.config.js      # Tailwind CSS configuration
│   └── vite.config.ts          # Build configuration
├── docker-compose.yml          # Local development environment
└── README.md                   # This file
```

## Technology Stack

### Backend
- **Java 17** - Core language for backend services
- **Spring Boot 2.7.18** - Application framework with embedded Tomcat
- **Spring Security** - Authentication, authorization, and JWT token management
- **Spring Data JPA** - Data persistence with Hibernate ORM
- **PostgreSQL** - Relational database for data storage
- **Maven** - Dependency management and build tooling

### Frontend
- **TypeScript** - Type-safe JavaScript development
- **Tailwind CSS** - Utility-first CSS framework for rapid UI development
- **Vite** - Fast build tool and development server
- **Vanilla JavaScript** - No framework dependencies, just modern ES6+ features

### Infrastructure
- **Docker** - Containerized development environment
- **Docker Compose** - Multi-service orchestration for local development

## Core Features

### Authentication & Security
- Employee login with email/password
- JWT token-based session management
- Role-based access control
- Secure API endpoints with proper authorization

### Activation Workflows
- **New Line Activation**: Complete workflow for new customers
  - Customer information capture
  - Credit check integration
  - Device selection from inventory
  - Plan selection and pricing
  - Carrier activation processing
  
- **Device Upgrade**: Existing customer device replacement
  - Customer lookup and verification
  - Trade-in value assessment
  - New device selection
  - Plan modification if needed

### Inventory Management
- Real-time device availability
- Pricing and specification details
- Stock level tracking
- Device images and descriptions

### Reporting & Analytics
- Activation history and status tracking
- Sales performance metrics
- Customer activity reports
- Pending activation management

## Getting Started

### Prerequisites
Make sure you have these installed on your development machine:
- **Java 17** or higher (check with `java -version`)
- **Node.js 16** or higher (check with `node --version`)
- **Maven 3.6** or higher (check with `mvn --version`)
- **Docker Desktop** running with Docker Compose support

### Local Development Setup

1. **Clone and navigate to the project:**
   ```bash
   cd mobile-activation-app
   ```

2. **Start the PostgreSQL database:**
   ```bash
   docker-compose up -d
   ```
   This creates a PostgreSQL container with the database schema and sample data.

3. **Start the Spring Boot backend:**
   ```bash
   cd backend
   mvn spring-boot:run
   ```
   The backend will start on port 8080. Wait for the "Started MobileActivationApplication" message.

4. **Start the frontend development server:**
   ```bash
   cd frontend
   npm install
   npm run dev
   ```
   The frontend will start on port 3000. Wait for the "Local: http://localhost:3000/" message.

5. **Access the application:**
   - Open your browser to http://localhost:3000
   - Use the test credentials: `john.doe@retail.com` / `password123`

### Development Workflow

- **Backend changes**: The Spring Boot application automatically restarts when you modify Java files
- **Frontend changes**: Vite provides hot module replacement for instant updates
- **Database changes**: Restart the Docker container to apply schema changes

## API Reference

### Authentication
- `POST /api/auth/login` - Employee authentication
- `POST /api/auth/logout` - Employee logout

### Activations
- `POST /api/activations` - Create new activation
- `POST /api/activations/upgrade` - Process device upgrade
- `GET /api/activations` - List all activations
- `GET /api/activations/recent` - Get recent activations
- `PUT /api/activations/{id}/confirm` - Confirm pending activation

### Inventory
- `GET /api/devices` - List available devices
- `GET /api/plans` - List available plans

### Reports
- `GET /api/activations` - Activation history for reporting

## Configuration

### Backend Configuration (`backend/src/main/resources/application.yml`)
- Database connection settings
- JWT secret key configuration
- Server port and context path
- Logging levels

### Frontend Configuration
- API endpoint URLs in `src/services/`
- Tailwind CSS customization in `tailwind.config.js`
- Build settings in `vite.config.ts`

## Database Schema

The application uses several key entities:
- **Employees**: Store staff information and roles
- **Customers**: Customer details and contact information
- **Devices**: Available devices with specifications and pricing
- **Plans**: Service plans with features and costs
- **Activations**: Records of all activation transactions

## Security Considerations

- JWT tokens expire after 24 hours
- Passwords are hashed using BCrypt
- API endpoints require valid authentication tokens
- Role-based access control for sensitive operations
- CORS configuration for frontend-backend communication

## Troubleshooting

### Common Issues

**Backend won't start:**
- Check if port 8080 is available
- Verify Java 17 is installed and in PATH
- Ensure PostgreSQL container is running

**Frontend build errors:**
- Run `npm install` to ensure dependencies are installed
- Check Node.js version compatibility
- Clear `node_modules` and reinstall if needed

**Database connection issues:**
- Verify Docker Desktop is running
- Check if PostgreSQL container is healthy
- Review database credentials in `application.yml`

**Port conflicts:**
- Change ports in configuration files if needed
- Kill existing processes using the ports

### Logs and Debugging

- **Backend logs**: Check the terminal running `mvn spring-boot:run`
- **Frontend logs**: Check the terminal running `npm run dev`
- **Database logs**: Run `docker-compose logs postgres`

## Deployment

### Backend Deployment
1. Build the application: `mvn clean package`
2. Deploy the JAR file to your target environment
3. Configure environment variables for production settings
4. Set up a production PostgreSQL instance

### Frontend Deployment
1. Build for production: `npm run build`
2. Deploy the `dist` folder to your web server
3. Configure reverse proxy for API routing
4. Set up HTTPS certificates

## Contributing

When working on this codebase:
- Follow Java naming conventions for backend code
- Use TypeScript strict mode for frontend development
- Maintain consistent code formatting
- Add appropriate error handling and logging
- Test changes thoroughly before committing