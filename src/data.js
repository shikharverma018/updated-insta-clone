// Dummy data arrays for the application
// Beginner friendly structure

export const users = [
  {
    id: 1,
    username: "vishwajit",
    fullName: "Vishwajit Jaiswal",
    profilePic: "https://i.pravatar.cc/150?img=11",
    followers: 1200,
    following: 150,
    posts: 10,
    bio: "Passionate developer. Learning React.",
  },
  {
    id: 2,
    username: "john_doe",
    fullName: "John Doe",
    profilePic: "https://i.pravatar.cc/150?img=33",
    followers: 500,
    following: 300,
    posts: 5,
    bio: "Traveler & Photographer",
  },
  {
    id: 3,
    username: "jane_smith",
    fullName: "Jane Smith",
    profilePic: "https://i.pravatar.cc/150?img=47",
    followers: 800,
    following: 200,
    posts: 20,
    bio: "Food lover",
  }
];

export const stories = [
  { id: 1, username: "john_doe", profilePic: "https://i.pravatar.cc/150?img=33", hasUnseenStory: true },
  { id: 2, username: "jane_smith", profilePic: "https://i.pravatar.cc/150?img=47", hasUnseenStory: true },
  { id: 3, username: "travel_bug", profilePic: "https://i.pravatar.cc/150?img=52", hasUnseenStory: true },
  { id: 4, username: "foodie", profilePic: "https://i.pravatar.cc/150?img=12", hasUnseenStory: false },
  { id: 5, username: "tech_guru", profilePic: "https://i.pravatar.cc/150?img=15", hasUnseenStory: true },
  { id: 6, username: "fitness_freak", profilePic: "https://i.pravatar.cc/150?img=68", hasUnseenStory: false },
];

export const posts = [
  {
    id: 1,
    userId: 2,
    username: "john_doe",
    profilePic: "https://i.pravatar.cc/150?img=33",
    location: "New York, USA",
    postImage: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=500&h=500&fit=crop",
    likes: 124,
    caption: "Loving the city vibes! 🗽",
    hashtags: "#newyork #travel #city",
    comments: [
      { id: 1, username: "jane_smith", text: "Looks amazing!" },
      { id: 2, username: "vishwajit", text: "Great shot!" }
    ],
    timePosted: "2 hours ago"
  },
  {
    id: 2,
    userId: 3,
    username: "jane_smith",
    profilePic: "https://i.pravatar.cc/150?img=47",
    location: "Paris, France",
    postImage: "https://images.unsplash.com/photo-1502602898657-3e907614d422?w=500&h=500&fit=crop",
    likes: 350,
    caption: "Bonjour Paris! 🥐☕",
    hashtags: "#paris #france #vacation",
    comments: [
      { id: 1, username: "john_doe", text: "Enjoy your trip!" }
    ],
    timePosted: "5 hours ago"
  },
  {
    id: 3,
    userId: 1,
    username: "vishwajit",
    profilePic: "https://i.pravatar.cc/150?img=11",
    location: "Home Workspace",
    postImage: "https://images.unsplash.com/photo-1555099962-4199c345e5dd?w=500&h=500&fit=crop",
    likes: 42,
    caption: "Coding late night 💻☕",
    hashtags: "#coding #react #developer",
    comments: [],
    timePosted: "1 day ago"
  }
];

export const exploreImages = [
  "https://images.unsplash.com/photo-1506744626753-1fa28f67c9bf?w=300&h=300&fit=crop",
  "https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=300&h=300&fit=crop",
  "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=300&h=300&fit=crop",
  "https://images.unsplash.com/photo-1444464666168-49b626424081?w=300&h=300&fit=crop",
  "https://images.unsplash.com/photo-1433086966358-54859d0ed716?w=300&h=300&fit=crop",
  "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=300&h=300&fit=crop",
  "https://images.unsplash.com/photo-1503023345310-bd7c1de61c7d?w=300&h=300&fit=crop",
  "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=300&h=300&fit=crop",
  "https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=300&h=300&fit=crop",
];

export const reels = [
  {
    id: 1,
    username: "nature_lovers",
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4", // Using a dummy public video
    likes: "10k",
    comments: "500",
    caption: "Beautiful nature #nature #waterfall"
  },
  {
    id: 2,
    username: "funny_cats",
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4", // Reusing for simplicity
    likes: "45k",
    comments: "1k",
    caption: "Cat doing funny things! 😂 #cats #funny"
  }
];

export const messages = [
  { id: 1, username: "john_doe", profilePic: "https://i.pravatar.cc/150?img=33", lastMessage: "Hey, what's up?", time: "2m" },
  { id: 2, username: "jane_smith", profilePic: "https://i.pravatar.cc/150?img=47", lastMessage: "Sent an attachment.", time: "1h" },
  { id: 3, username: "tech_guru", profilePic: "https://i.pravatar.cc/150?img=15", lastMessage: "Can you help with React?", time: "5h" }
];

export const notifications = [
  { id: 1, type: "like", username: "john_doe", profilePic: "https://i.pravatar.cc/150?img=33", text: "liked your post.", time: "1h" },
  { id: 2, type: "follow", username: "jane_smith", profilePic: "https://i.pravatar.cc/150?img=47", text: "started following you.", time: "3h" },
  { id: 3, type: "comment", username: "tech_guru", profilePic: "https://i.pravatar.cc/150?img=15", text: "commented: 'Nice work!'", time: "1d" }
];
