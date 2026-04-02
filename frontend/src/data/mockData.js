export const MOCK_MOVIES = [
  {
    _id: "m1",
    title: "Dune: Part Two",
    description: "Paul Atreides unites with Chani and the Fremen while on a warpath of revenge against the conspirators who destroyed his family.",
    language: "English",
    genre: "Action, Sci-Fi",
    duration: 166,
    releaseDate: "2024-03-01",
    posterUrl: "https://m.media-amazon.com/images/M/MV5BNTc0YmQxMjEtODI5MC00NjFiLTlkMWUtOGQ5NjFmYWUyZGJhXkEyXkFqcGc@._V1_.jpg"
  },
  {
    _id: "m2",
    title: "Kung Fu Panda 4",
    description: "After Po is tapped to become the Spiritual Leader of the Valley of Peace, he needs to find and train a new Dragon Warrior.",
    language: "English, Hindi",
    genre: "Animation, Action",
    duration: 94,
    releaseDate: "2024-03-08",
    posterUrl: "https://m.media-amazon.com/images/M/MV5BMzJlNGYxYzQtOTg4MC00OTMyLTkwYzMtZDRlNTgwY2YwOWYxXkEyXkFqcGc@._V1_.jpg"
  },
  {
    _id: "m3",
    title: "Dhurandar 2",
    description: "A dramatic, high-budget action thriller starring Ranveer Singh, featuring a rugged hero, intense explosions, and an epic cinematic clash.",
    language: "Hindi",
    genre: "Action, Thriller",
    duration: 154,
    releaseDate: "2026-03-19",
    posterUrl: "https://m.media-amazon.com/images/M/MV5BNzdkNjAxNWMtNWY3My00NTI1LTg2YWQtOGI3MDA0NzdhMjEyXkEyXkFqcGc@._V1_.jpg"
  },
  {
    _id: "m4",
    title: "Project Hail Mary",
    description: "A lone astronaut floating near a massive, complex spaceship in deep space must save humanity from an extinction-level event.",
    language: "English",
    genre: "Sci-Fi, Adventure",
    duration: 135,
    releaseDate: "2025-05-15",
    posterUrl: "https://m.media-amazon.com/images/M/MV5BNTkwNzJiYTctNzI3NC00NjE1LTlhYjktY2Q5MTdmMWFmNzcxXkEyXkFqcGc@._V1_.jpg"
  }
];

export const MOCK_THEATERS = [
  { _id: "t1", name: "INOX: Mall of Jaipur", city: "Jaipur", address: "Gandhi Path W" },
  { _id: "t2", name: "Cinepolis: Pink Square Mall", city: "Jaipur", address: "Adarsh Nagar" },
  { _id: "t3", name: "Cinepolis: WTP", city: "Jaipur", address: "Malviya Nagar" },
];

export const MOCK_SHOWS = [
  { _id: "s1", movie: "m1", theater: "t1", date: "2024-04-10", startTime: "10:30", ticketPrice: 450, totalSeats: 60, availableSeats: 45 },
  { _id: "s2", movie: "m3", theater: "t2", date: "2024-04-10", startTime: "14:15", ticketPrice: 450, totalSeats: 60, availableSeats: 10 },
  { _id: "s3", movie: "m4", theater: "t3", date: "2024-04-10", startTime: "18:00", ticketPrice: 300, totalSeats: 100, availableSeats: 98 },
  { _id: "s4", movie: "m2", theater: "t1", date: "2024-04-10", startTime: "09:00", ticketPrice: 200, totalSeats: 80, availableSeats: 50 },
  { _id: "s5", movie: "m3", theater: "t3", date: "2024-04-11", startTime: "20:00", ticketPrice: 500, totalSeats: 120, availableSeats: 60 },
];

export const MOCK_STREAMS = [
  {
    _id: "str1",
    title: "Oppenheimer",
    description: "The story of American scientist J. Robert Oppenheimer and his role in the development of the atomic bomb.",
    language: "English",
    genre: "Biography, Drama",
    duration: 180,
    price: 199,
    posterUrl: "https://m.media-amazon.com/images/M/MV5BN2JkMDc5MGQtZjg3YS00NmFiLWIyZmQtZTJmNTM5MjVmYTQ4XkEyXkFqcGc@._V1_.jpg"
  },
  {
    _id: "str2",
    title: "Jawan",
    description: "A high-octane action thriller which outlines the emotional journey of a man who is set to rectify the wrongs in society.",
    language: "Hindi",
    genre: "Action, Thriller",
    duration: 169,
    price: 149,
    posterUrl: "https://m.media-amazon.com/images/M/MV5BMGExNGI1NDktOWI2Mi00NDM3LWIxMmQtNTQxYTgzMzI0MTA1XkEyXkFqcGc@._V1_.jpg"
  }
];

export const MOCK_EVENTS = [
  {
    _id: "ev1",
    title: "Karan Aujhla Live Concert",
    description: "Karan Aujhla brings his signature Punjabi rap and energetic performances to your city.",
    location: "Mahalaxmi Race Course, Mumbai",
    date: "2024-03-16",
    price: 3500,
    category: "Music Concert",
    imageUrl: "https://m.media-amazon.com/images/M/MV5BNmMwNWQ2MTgtYTgxYy00MDg5LTg2NjUtZDA0OTUwY2YwM2EzXkEyXkFqcGc@._V1_.jpg"
  },
  {
    _id: "ev2",
    title: "Zakir Khan Live",
    description: "India's favorite comedian brings his latest special to your city.",
    location: "Jawahar Kala Kendra, Jaipur",
    date: "2024-04-05",
    price: 999,
    category: "Comedy Show",
    imageUrl: "https://m.media-amazon.com/images/M/MV5BNWY2MjU3OTAtMjcxZi00OWJjLThkNjEtZjgxNDE3ODFjYTY3XkEyXkFqcGc@._V1_.jpg"
  }
];
