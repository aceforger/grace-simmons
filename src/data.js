export const authorInfo = {
  name: "Grace Simmons",
  firstName: "Grace",
  email: "erics2232@gmail.com",
  bio: "Grace Simmons is the eldest of three sisters. She is a published author with the Secret Series. The first book, 'Unexpected,' was written at the age of eleven, released in 2012. Upon launching the book, she used the opportunity to tour a few schools, with the hopes of inspiring other children and teens to pursue their dreams and work hard.",
  bio2: "She organized a book club in her middle school in order to challenge students to read more and expand their vocabulary. She intends to use some of the book's profits to give back to the community through charity. Her books are available for sale online at Barnes and Nobles, Amazon.com, and are also available for e-book.",
  roles: ["Author", "Speaker", "Youth Advocate", "Philanthropist"]
}

export const book = [
  {
    id: 1,
    title: "Unexpected",
    subtitle: "Secret Series #1",
    description: "Eight kids, eight secrets. Sally Jenkins is just an average girl, but that all changes when she takes a routine ride on a safe road and it turns deadly. What she thinks is a freak accident turns out to be intentional.",
    description2: "She soon figures out that someone is out there watching her and her friends, trying to hunt them down. She and her two new friends, Thomas and Talia, work together to uncover the truth about her dangerous past.",
    description3: "Can all seven of them work together long enough to stop evil from rising? Can they manage to stay in the same room without ripping each other's throats out? Will they be able to survive this adventure? But most importantly, will they succeed?",
    coverImage: "/images/unexpected.jpg",
    status: "published",
    statusText: "Available Now",
    themes: ["Young Adult", "Mystery", "Friendship", "Adventure"],
    // purchaseLinks: [
    //   { name: "Amazon", url: "#" },
    //   { name: "Barnes & Noble", url: "#" }
    // ]
  },
  {
    id: 2,
    title: "Released",
    subtitle: "Secret Series #2",
    description: "Sally Jenkins is finally getting used to things. After the whole saving the world fiasco cooled down, life continued as usual. She and her friends went back to their regular lives and dealt with tests, quizzes, teachers, and other teenager-esque things, but she still couldn't shake the feeling their work wasn't quite finished yet.",
    description2: "This feeling is confirmed when she is chased down by a mysterious stranger who seems to know more about her and her friends than they do about themselves. With a great evil growing and a new danger introduced, they're hurled into a whole new mystery, and this time around, the stakes are raised.",
    description3: "Just when they thought the adventure was over, a new one began.",
    coverImage: "/images/release.jpg",
    status: "published",
    statusText: "Available Now",
    themes: ["Young Adult", "Mystery", "Adventure", "Thriller"],
    // purchaseLinks: [
    //   { name: "Amazon", url: "#" },
    //   { name: "Barnes & Noble", url: "#" }
    // ]
  }
]

export const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Books", href: "#books" },
  { name: "Reviews", href: "#reviews" },
  { name: "Contact", href: "#contact" },
]

export const contactInfo = {
  email: "erics2232@gmail.com"
}

export const reviews = [
  {
    id: 1,
    bookTitle: "Unexpected",
    bookId: 1,
    reviewer: "LDB",
    rating: 5,
    date: "December 24, 2013",
    title: "Grace is my bestie",
    verified: true,
    review: "Grace and I have been friends since 5th grade. She was the first person I talked to when I entered the classroom of my new school. She is a nice, wonderful and caring person. I love her.",
    helpful: 1
  }
]