const mongoose = require('mongoose');
const dotenv = require('dotenv');
const connectDB = require('./config/db');

// Load Models
const Movie = require('./models/Movie');
const Event = require('./models/Event');
const Stream = require('./models/Stream');
const Theater = require('./models/Theater');
const Show = require('./models/Show');
const User = require('./models/User');

dotenv.config();

connectDB();

const importData = async () => {
  try {
    await Movie.deleteMany();
    await Event.deleteMany();
    await Stream.deleteMany();
    await Theater.deleteMany();
    await Show.deleteMany();
    await User.deleteMany();

    const movies = await Movie.insertMany([
      {
        title: "Dune: Part Two",
        description: "Paul Atreides unites with Chani and the Fremen while on a warpath of revenge against the conspirators who destroyed his family.",
        language: "English",
        genre: "Action, Sci-Fi",
        duration: 166,
        releaseDate: "2024-03-01",
        posterUrl: "https://m.media-amazon.com/images/M/MV5BNTc0YmQxMjEtODI5MC00NjFiLTlkMWUtOGQ5NjFmYWUyZGJhXkEyXkFqcGc@._V1_.jpg"
      },
      {
        title: "Kung Fu Panda 4",
        description: "After Po is tapped to become the Spiritual Leader of the Valley of Peace, he needs to find and train a new Dragon Warrior.",
        language: "English, Hindi",
        genre: "Animation, Action",
        duration: 94,
        releaseDate: "2024-03-08",
        posterUrl: "https://m.media-amazon.com/images/M/MV5BMzJlNGYxYzQtOTg4MC00OTMyLTkwYzMtZDRlNTgwY2YwOWYxXkEyXkFqcGc@._V1_.jpg"
      },
      {
        title: "Dhurandar 2",
        description: "A dramatic, high-budget action thriller starring Ranveer Singh, featuring a rugged hero, intense explosions, and an epic cinematic clash.",
        language: "Hindi",
        genre: "Action, Thriller",
        duration: 154,
        releaseDate: "2026-03-19",
        posterUrl: "https://m.media-amazon.com/images/M/MV5BNzdkNjAxNWMtNWY3My00NTI1LTg2YWQtOGI3MDA0NzdhMjEyXkEyXkFqcGc@._V1_.jpg"
      },
      {
        title: "Project Hail Mary",
        description: "A lone astronaut floating near a massive, complex spaceship in deep space must save humanity from an extinction-level event.",
        language: "English",
        genre: "Sci-Fi, Adventure",
        duration: 135,
        releaseDate: "2025-05-15",
        posterUrl: "https://m.media-amazon.com/images/M/MV5BNTkwNzJiYTctNzI3NC00NjE1LTlhYjktY2Q5MTdmMWFmNzcxXkEyXkFqcGc@._V1_.jpg"
      }
    ]);

    await Stream.insertMany([
      {
        title: "Oppenheimer",
        description: "The story of American scientist J. Robert Oppenheimer and his role in the development of the atomic bomb.",
        language: "English",
        genre: "Biography, Drama",
        duration: 180,
        price: 199,
        posterUrl: "https://m.media-amazon.com/images/M/MV5BN2JkMDc5MGQtZjg3YS00NmFiLWIyZmQtZTJmNTM5MjVmYTQ4XkEyXkFqcGc@._V1_.jpg"
      },
      {
        title: "Jawan",
        description: "A high-octane action thriller which outlines the emotional journey of a man who is set to rectify the wrongs in society.",
        language: "Hindi",
        genre: "Action, Thriller",
        duration: 169,
        price: 149,
        posterUrl: "https://m.media-amazon.com/images/M/MV5BMGExNGI1NDktOWI2Mi00NDM3LWIxMmQtNTQxYTgzMzI0MTA1XkEyXkFqcGc@._V1_.jpg"
      }
    ]);

    await Event.insertMany([
      {
        title: "Karan Aujhla Live Concert",
        description: "Karan Aujhla brings his signature Punjabi rap and energetic performances to your city.",
        location: "Mahalaxmi Race Course, Mumbai",
        date: "2024-03-16",
        price: 3500,
        category: "Music Concert",
        imageUrl: "https://m.media-amazon.com/images/M/MV5BNmMwNWQ2MTgtYTgxYy00MDg5LTg2NjUtZDA0OTUwY2YwM2EzXkEyXkFqcGc@._V1_.jpg"
      },
      {
        title: "Zakir Khan Live",
        description: "India's favorite comedian brings his latest special to your city.",
        location: "Jawahar Kala Kendra, Jaipur",
        date: "2024-04-05",
        price: 999,
        category: "Comedy Show",
        imageUrl: "https://m.media-amazon.com/images/M/MV5BNWY2MjU3OTAtMjcxZi00OWJjLThkNjEtZjgxNDE3ODFjYTY3XkEyXkFqcGc@._V1_.jpg"
      }
    ]);

    const theaters = await Theater.insertMany([
      { name: "INOX: Mall of Jaipur", city: "Jaipur", address: "Gandhi Path W" },
      { name: "Cinepolis: Pink Square Mall", city: "Jaipur", address: "Adarsh Nagar" },
      { name: "Cinepolis: WTP", city: "Jaipur", address: "Malviya Nagar" },
      { name: "PVR: Director's Cut", city: "Delhi", address: "Vasant Kunj" },
      { name: "PVR: Select Citywalk", city: "Delhi", address: "Saket" },
      { name: "INOX: Nexus", city: "Bengaluru", address: "Koramangala" },
      { name: "PVR: Orion Mall", city: "Bengaluru", address: "Rajajinagar" }
    ]);

    const showsData = [];
    
    // Add dummy shows for movies
    movies.forEach(movie => {
        theaters.forEach(theater => {
            const numShows = Math.floor(Math.random() * 3) + 2; // 2 to 4 shows per theater per movie
            for(let i=0; i<numShows; i++) {
                showsData.push({
                    movie: movie._id,
                    theater: theater._id,
                    date: new Date(),
                    startTime: `${10 + (i*3)}:00`,
                    ticketPrice: 200 + Math.floor(Math.random() * 300),
                    totalSeats: 100,
                    availableSeats: Math.floor(Math.random() * 100)
                });
            }
        });
    });

    await Show.insertMany(showsData);

    console.log('Data Imported!');
    process.exit();
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

importData();
