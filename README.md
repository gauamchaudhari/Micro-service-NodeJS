# Micro-service-NodeJS

Micro-service-NodeJS is a scalable microservices application built with Node.js, Express, and MySQL. It demonstrates a complete microservices ecosystem with API Gateway pattern, JWT authentication, and service-to-service communication.

## Features

- **API Gateway**: Centralized entry point for all microservices, handling requests and routing them to the appropriate service.
- **Product Management**:
  - **Get All Products**: Fetches a list of all products from the product service.
  - **Create Product**: Allows the creation of a new product.
  - **Get Product by ID**: Retrieves a specific product using its ID.
  - **Update Product**: Updates the details of an existing product.
  - **Delete Product**: Removes a product from the database.

## Technologies Used

- **Node.js**: JavaScript runtime for building scalable network applications.
- **Express**: Web framework for Node.js to build APIs.
- **MySQL**: Relational database management system for data storage.
- **Axios**: Promise-based HTTP client for making requests to upstream services.
- **JWT**: JSON Web Tokens for secure authentication.

## Installation

1. Clone the repository.
2. Navigate to the project directory.
3. Run `npm install` to install dependencies.
4. Set up your environment variables in a `.env` file.
5. Start the application with `npm start`.

## Docker Setup

To run the application using Docker, you can use Docker Compose. Follow these steps:

1. Ensure Docker and Docker Compose are installed on your machine.
2. Navigate to the project directory.
3. Run the following command to build and start the services:
   ```bash
   docker-compose up --build
   ```

## Usage

- The application exposes various endpoints for product management, which can be accessed through the API Gateway.

## Contributing

Feel free to submit issues or pull requests for improvements and features.
