// TODO: Fetch all books and use filter() to keep only the Fantasy books
async function getFantasyBooks() {
  try {
    const response = await fetch("https://matthew-dean-brown.github.io/lifechoices_api/");
    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`);
    }

    const books = await response.json();

    const fantasyBooks = books.filter((book) => {
      if (!book || !book.genres) return false;

      if (Array.isArray(book.genres)) {
        return book.genres.some(
          (genre) => typeof genre === "string" && genre.trim().toLowerCase() === "fantasy"
        );
      }

      return typeof book.genres === "string" && book.genres.trim().toLowerCase() === "fantasy";
    });

    console.log(fantasyBooks);
    return fantasyBooks;
  } catch (error) {
    console.error("Failed to fetch books:", error);
  }
}

getFantasyBooks();

// TODO: Use sort() to order the books by rating, highest first
const sampleBooks = [
{title: "purple Hibiscus", rating: 4.2},
{title: "half of a yellow sun", rating: 4.4},
{title: "Americanah", rating: 4.3},
{title: "the hobbit", rating: 4.7},
{title: "the fellowship of the ring", rating: 4.6},
{title: "born a crime", rating: 4.8},
{title: "kindred", rating: 4.5},
{title: "Parable of the Sower", rating: 4.3},
{title: "one hundred years of solitude", rating: 4.1},
{title: "love in the time of cholera", rating: 3.9},
{title: "A wizard of Earthsea", rating: 4},
{title: "the left hand of darkness", rating: 4.1},
{title: "1984", rating: 4.6},
{title: "animal farm", rating: 4},
]
sampleBooks.sort((a, b) => b.rating - a.rating);
console.log(sampleBooks);

// TODO: Use find() to get the first book published before 1950
const classicbooks = [
  { title: "purple Hibiscus", rating: 4.2, year: 2003 },
  { title: "half of a yellow sun", rating: 4.4, year: 2006 },
  { title: "Americanah", rating: 4.3, year: 2013 },
  { title: "the hobbit", rating: 4.7, year: 1937 },
  { title: "the fellowship of the ring", rating: 4.6, year: 1954 },
  { title: "born a crime", rating: 4.8, year: 2016 },
  { title: "kindred", rating: 4.5, year: 1979 },
  { title: "Parable of the Sower", rating: 4.3, year: 1993 },
  { title: "one hundred years of solitude", rating: 4.1, year: 1967 },
  { title: "love in the time of cholera", rating: 3.9, year: 1985 },
  { title: "A wizard of Earthsea", rating: 4, year: 1968 },
  { title: "the left hand of darkness", rating: 4.1, year: 1969 },
  { title: "1984", rating: 4.6, year: 1949 },
  { title: "animal farm", rating: 4, year: 1945 }
];

const classicbook = classicbooks.find(book => book.year < 1950);

console.log(classicbook);

// TODO: Use reduce() to work out the average number of pages, rounded to one decimal place
const pages = [ 307, 433, 588, 310, 423, 304, 264, 345, 417, 348, 183, 304, 328, 112 ];
const totalpages = pages.reduce((sum, pagecount) => sum + pagecount, 0);
const averagepages = totalpages / pages.length;
const roundedaveragepages = Math.round(averagepages * 10) / 10;
const roundedString = roundedaveragepages.toFixed(1);
console.log(roundedString);

// TODO: Fetch the authors and add an authorName property to each book using its authorId
const API_URL = "https://matthew-dean-brown.github.io/lifechoices_api/";

async function getBooksByAuthor(authorName) {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error(`HTTP error: ${response.status}`);
  }

  const { books, authors } = await response.json(); 

  const authorMap = new Map(authors.map((a) => [a.id, a.name]));

  return books
    .map((book) => ({
      ...book,
      authorName: authorMap.get(book.authorId) || "Unknown Author",
    }))
    .filter((book) => book.authorName.toLowerCase() === authorName.toLowerCase());
}

getBooksByAuthor("Chimamanda Ngozi Adichie")
  .then((books) => {
    console.log("Books:", books);
    console.log("Titles:", books.map((book) => book.title));
  })
  .catch((error) => console.log(`Sorry, something went wrong. (${error.message})`));

// TODO: Fetch a single author by id (/authors/6) and use filter() on the books to list the titles they wrote

const API_BASE_URL = "https://matthew-dean-brown.github.io/lifechoices_api/";

async function fetchAuthorTitles(id) {
  try {
    const response = await fetch(API_BASE_URL);
    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }

    const { authors, books } = await response.json(); 

    const author = authors.find((a) => a.id === id);       
    if (!author) {
      throw new Error(`No author with id ${id}`);
    }

    const titles = books
      .filter((book) => book.authorId === author.id)    
      .map((book) => book.title);                          

    console.log(`${author.name} wrote:`, titles);
  } catch (error) {
    console.log(`Sorry, we couldn't load the author. (${error.message})`);
  }
}

fetchAuthorTitles(6);

//Fetch the loans for one member using a query string (/loans?memberId=1) and log
//how many books they have borrowed
async function fetchMemberLoans(memberId) {
  try {
    const response = await fetch(`${API_BASE_URL}/`);
    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }

    const { loans } = await response.json();
    const memberLoans = loans.filter((loan) => loan.memberId === memberId);

    console.log(`Member ${memberId} has borrowed ${memberLoans.length} books.`);
  } catch (error) {
    console.log(`Sorry, we couldn't load the loans. (${error.message})`);
  }
}

fetchMemberLoans(1);