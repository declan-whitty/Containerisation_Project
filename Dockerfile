# Use the official Node.js 18 image
FROM node:18

# Set working directory
WORKDIR /usr/src/app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy all other files
COPY . .

# Set environment variables
ENV NODE_ENV=development

# Expose the port
EXPOSE 3000

# Command to run the app
CMD ["npm", "start"]
