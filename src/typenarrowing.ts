const drinkTypes: string[] = ["coffee", "tea", "juice", "water"];

const OrderedDrink: (drink: string) => string = (drink: string) => {
  if (drinkTypes.includes(drink)) {
    return `You ordered a ${drink}.`;
  } else {
    return "Invalid drink selection.";
  }
};

console.log(OrderedDrink("ter"));

const InvoiceStatus: (status: string | number) => string = (
  status: string | number,
) => {
  if (typeof status === "number") {
    return `Invoice amount: ${status.toFixed(2)}`;
  }
  switch (status) {
    case "paid":
      return "Invoice has been paid.";
    case "pending":
      return "Invoice is pending payment.";
    case "overdue":
      return "Invoice is overdue.";
    default:
      return "Invalid invoice status.";
  }
};

console.log(InvoiceStatus("paid"));
console.log(InvoiceStatus("pending"));
console.log(InvoiceStatus("overdue"));
console.log(InvoiceStatus(100.5));

// exhaustive check

class mmoGame{
  albion(){
    return `Albion Online is a sandbox MMORPG.`;
  }
}
class arpgGame{
  DiabloImmortal(){
    return `Diablo Immortal is a action-based ARPG.`;
  }
}

function describeGame(game: mmoGame | arpgGame): string {
  return `the game called ${game instanceof mmoGame ? game.albion() : game.DiabloImmortal()} is being played.`;
}

console.log(describeGame(new mmoGame()));
console.log(describeGame(new arpgGame()));


// default / UDF types

type animeInfo ={
  title: string;
  genre: string;
  episodes: number;
}

function hasAllDetails(anime: any): anime is animeInfo {
  return (
    typeof anime === "object" && anime !== null && 
    typeof anime.title === "string" && typeof anime.genre === "string" && 
    typeof anime.episodes === "number"
  )
}

function displayAnimeInfo(anime: any): string {
  if (hasAllDetails(anime)) {
    return `Anime: ${anime.title}, Genre: ${anime.genre}, Episodes: ${anime.episodes}`;
  } else {
    return "Anime information is incomplete or invalid.";
  }
}

console.log(displayAnimeInfo({ title: "Naruto", genre: "Action", episodes: 220 }));
console.log(displayAnimeInfo({ title: "One Piece", genre: "Adventure" }));