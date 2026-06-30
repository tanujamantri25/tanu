require('dotenv').config();
const dns = require('dns');
try {
  dns.setServers(['8.8.8.8', '8.8.4.4']);
} catch (e) {
  console.warn('Could not set custom DNS servers:', e.message);
}
const mongoose = require('mongoose');
const Movie = require('./models/Movie');
const Show = require('./models/Show');
const Booking = require('./models/Booking');

const moviesData = [
  {
    title: "Dune: Part Two",
    description: "Paul Atreides unites with Chani and the Fremen while seeking revenge against the conspirators who destroyed his family. Facing a choice between the love of his life and the fate of the universe, he endeavors to prevent a terrible future only he can foresee.",
    genre: ["Sci-Fi", "Adventure", "Action"],
    language: "English",
    duration: 166,
    rating: "PG-13",
    ratingScore: 8.8,
    posterUrl: "https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=600&auto=format&fit=crop",
    bannerUrl: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?q=80&w=1200&auto=format&fit=crop",
    releaseDate: new Date("2024-03-01"),
    status: "now-showing",
    cast: ["Timothée Chalamet", "Zendaya", "Rebecca Ferguson", "Josh Brolin"]
  },
  {
    title: "Oppenheimer",
    description: "The story of American scientist J. Robert Oppenheimer and his role in the development of the atomic bomb, which changed the course of history.",
    genre: ["Biography", "Drama", "History"],
    language: "English",
    duration: 180,
    rating: "R",
    ratingScore: 8.9,
    posterUrl: "https://images.unsplash.com/photo-1461360370896-922624d12aa1?q=80&w=600&auto=format&fit=crop",
    bannerUrl: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?q=80&w=1200&auto=format&fit=crop",
    releaseDate: new Date("2023-07-21"),
    status: "now-showing",
    cast: ["Cillian Murphy", "Emily Blunt", "Matt Damon", "Robert Downey Jr."]
  },
  {
    title: "Spider-Man: Across the Spider-Verse",
    description: "Miles Morales catapults across the Multiverse, where he encounters a team of Spider-People charged with protecting its very existence. When the heroes clash on how to handle a new threat, Miles must redefine what it means to be a hero.",
    genre: ["Animation", "Action", "Adventure"],
    language: "English",
    duration: 140,
    rating: "PG",
    ratingScore: 8.7,
    posterUrl: "https://images.unsplash.com/photo-1635805737707-575885ab0820?q=80&w=600&auto=format&fit=crop",
    bannerUrl: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?q=80&w=1200&auto=format&fit=crop",
    releaseDate: new Date("2023-06-02"),
    status: "now-showing",
    cast: ["Shameik Moore", "Hailee Steinfeld", "Oscar Isaac", "Jake Johnson"]
  },
  {
    title: "Interstellar",
    description: "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival. A masterpiece exploring love, space, time, and gravity.",
    genre: ["Sci-Fi", "Drama", "Adventure"],
    language: "English",
    duration: 169,
    rating: "PG-13",
    ratingScore: 8.6,
    posterUrl: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=600&auto=format&fit=crop",
    bannerUrl: "https://images.unsplash.com/photo-1447433589675-4adf56b400c7?q=80&w=1200&auto=format&fit=crop",
    releaseDate: new Date("2014-11-07"),
    status: "now-showing",
    cast: ["Matthew McConaughey", "Anne Hathaway", "Jessica Chastain", "Michael Caine"]
  },
  {
    title: "Deadpool & Wolverine",
    description: "Wolverine is recovering from his injuries when he crosses paths with the loudmouth, Deadpool. They team up to defeat a common enemy in a hilarious and action-packed adventure.",
    genre: ["Action", "Comedy", "Sci-Fi"],
    language: "English",
    duration: 127,
    rating: "R",
    ratingScore: 9.0,
    posterUrl: "https://images.unsplash.com/photo-1569003339405-ea396a5a8a90?q=80&w=600&auto=format&fit=crop",
    bannerUrl: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=1200&auto=format&fit=crop",
    releaseDate: new Date("2026-07-26"),
    status: "coming-soon",
    cast: ["Ryan Reynolds", "Hugh Jackman", "Emma Corrin", "Morena Baccarin"]
  },
  {
    title: "Joker: Folie à Deux",
    description: "The highly anticipated musical psychological thriller sequel to the 2019 film Joker, detailing the relationship between Arthur Fleck and Harley Quinn.",
    genre: ["Drama", "Crime", "Musical"],
    language: "English",
    duration: 138,
    rating: "R",
    ratingScore: 8.2,
    posterUrl: "https://images.unsplash.com/photo-1501430654243-c934ccd2c1c0?q=80&w=600&auto=format&fit=crop",
    bannerUrl: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=1200&auto=format&fit=crop",
    releaseDate: new Date("2026-10-04"),
    status: "coming-soon",
    cast: ["Joaquin Phoenix", "Lady Gaga", "Zazie Beetz", "Brendan Gleeson"]
  }
];

const getDatesArray = () => {
  const dates = [];
  const today = new Date();
  for (let i = 0; i < 3; i++) {
    const nextDate = new Date(today);
    nextDate.setDate(today.getDate() + i);
    const yyyy = nextDate.getFullYear();
    const mm = String(nextDate.getMonth() + 1).padStart(2, '0');
    const dd = String(nextDate.getDate()).padStart(2, '0');
    dates.push(`${yyyy}-${mm}-${dd}`);
  }
  return dates;
};

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connected to MongoDB for seeding...");

    // Clear existing collection records
    await Movie.deleteMany({});
    await Show.deleteMany({});
    await Booking.deleteMany({});
    console.log("Cleared old database records.");

    // Insert Movies
    const insertedMovies = await Movie.insertMany(moviesData);
    console.log(`Inserted ${insertedMovies.length} movies.`);

    // Generate Shows for now-showing movies
    const dates = getDatesArray();
    const showTimes = ["10:30", "13:45", "17:00", "20:30"];
    const halls = [
      { name: "Screen 1 (Dolby Atmos)", price: 12.5 },
      { name: "IMAX Laser 3D", price: 18.0 },
      { name: "VIP Gold Class", price: 25.0 }
    ];

    const showsToInsert = [];

    // Filter now-showing movies
    const activeMovies = insertedMovies.filter(m => m.status === 'now-showing');

    activeMovies.forEach(movie => {
      dates.forEach((date, dateIdx) => {
        // Distribute different screens and times
        showTimes.forEach((time, timeIdx) => {
          // Select hall based on time or movie
          const hall = halls[(timeIdx + dateIdx) % halls.length];
          
          showsToInsert.push({
            movie: movie._id,
            date: date,
            time: time,
            hallName: hall.name,
            price: hall.price,
            bookedSeats: [] // start with no booked seats
          });
        });
      });
    });

    const insertedShows = await Show.insertMany(showsToInsert);
    console.log(`Inserted ${insertedShows.length} showtimes across the next 3 days.`);

    console.log("Database seeded successfully!");
    process.exit(0);
  } catch (error) {
    console.error("Seeding error:", error);
    process.exit(1);
  }
};

seedDatabase();
