/**
 * Data Catalog Project Starter Code - SEA Stage 2
 *
 * This file is where you should be doing most of your work. You should
 * also make changes to the HTML and CSS files, but we want you to prioritize
 * demonstrating your understanding of data structures, and you'll do that
 * with the JavaScript code you write in this file.
 *
 * The comments in this file are only to help you learn how the starter code
 * works. The instructions for the project are in the README. That said, here
 * are the three things you should do first to learn about the starter code:
 * - 1 - Change something small in index.html or style.css, then reload your
 *    browser and make sure you can see that change.
 * - 2 - On your browser, right click anywhere on the page and select
 *    "Inspect" to open the browser developer tools. Then, go to the "console"
 *    tab in the new window that opened up. This console is where you will see
 *    JavaScript errors and logs, which is extremely helpful for debugging.
 *    (These instructions assume you're using Chrome, opening developer tools
 *    may be different on other browsers. We suggest using Chrome.)
 * - 3 - Add another string to the titles array a few lines down. Reload your
 *    browser and observe what happens. You should see a fourth "card" appear
 *    with the string you added to the array, but a broken image.
 *
 */
// this is used for knowing what wrestler is being selected
let selectedIndex = -1;
let lastRemovedWrestler = null;
// controls the index
let lastRemovedIndex = -1;

// the following is constants and where the images can be found on those links
const JOHN_CENA_URL = "https://static0.thesportsterimages.com/wordpress/wp-content/uploads/2025/12/mixcollage-09-dec-2025-04-17-pm-2545.jpg?w=1600&h=900&fit=crop"; const STEPHANIE_MCMAHON_URL = "https://i.pinimg.com/736x/e8/fb/2a/e8fb2a9108aa70726bb9f48f127c2765.jpg"; const CM_PUNK_URL = "https://dnm.nflximg.net/api/v6/BvVbc2Wxr2w6QuoANoSpJKEIWjQ/AAAAQaFn7ssnrT2yvTDQC_OQzpeBlbSvC6Byn1LpWTzANdrI2xOCfNcOSRafNNro9SIU096cjtpRnhXtpt3JgE7i9oK5Kp-RHwGtGHmK9wdWMzcAgks0Wnt6Smk6nQg4EcXnUX_OyU1Po5o8wmxP1iBVjBrTjfk.jpg?r=2a0"; const AJ_LEE_URL = "https://www.wwe.com/f/styles/gallery_img_l/public/photo/image/2013/11/SD_09172013rf_0376.jpg"; const BRYAN_DANIELSON_URL = "https://www.wwe.com/f/styles/gallery_img_l/public/photo/image/2014/04/RAW_1089_Photo_011.jpg"; const BECKY_LYNCH_URL = "https://s.yimg.com/ny/api/res/1.2/HPfI1JpSTEjE5GdDlA0mmQ--/YXBwaWQ9aGlnaGxhbmRlcjt3PTk2MDtoPTY0MDtjZj13ZWJw/https://media-mbst-pub-ue1.s3.amazonaws.com/creatr-uploaded-images/2019-09/043bd5a0-d9bc-11e9-bbdf-b057bf73d92f"; const RANDY_ORTON_URL = "https://static.independent.co.uk/2024/08/27/13/London_11062021at_4019-1.jpg?quality=75&width=1368&auto=webp"; const RHEA_RIPLEY_URL = "https://i0.wp.com/www.stadiumrant.com/wp-content/uploads/2025/02/rhea-ripley.jpg?w=1200&ssl=1"; const THE_ROCK_URL = "https://www.wwe.com/f/styles/gallery_img_l/public/photo/image/2013/02/14_rock3.jpg"; const SASHA_BANKS_URL = "https://static0.thesportsterimages.com/wordpress/wp-content/uploads/2020/10/Sasha-Banks-Raw-Womens-Champion-Cropped.jpg?q=50&fit=crop&w=825&dpr=1.5"; const REY_MYSTERIO_URL = "https://www.wwe.com/f/styles/gallery_img_l/public/photo/image/2013/12/SD_746_Photo_119.jpg"; const BAYLEY_URL = "https://www.wrestlinginc.com/img/gallery/bayley-details-her-fairytale-wwe-moment/intro-1732552942.webp"; const SHEAMUS_URL = "https://www.wwe.com/f/styles/gallery_img_l/public/all/2024/06/007_Sheamus_11_20_2011rf-67--d4f4bd43bfbdbf01e915e9b58e1df04c.jpg"; const BIANCA_BELAIR_URL = "https://s.yimg.com/ny/api/res/1.2/pMHilxtipAytHaWR0scQhg--/YXBwaWQ9aGlnaGxhbmRlcjt3PTI0MDA7aD0xODA0O2NmPXdlYnA-/https://s.yimg.com/os/creatr-uploaded-images/2025-02/a9e547c0-f527-11ef-be76-288d013789d3"; const KOFI_KINGSTON_URL = "https://jokermag.com/wp-content/uploads/2024/05/Kofi-Kingston-Story-1-1024x576.webp"; const NIKKI_BELLA_URL = "https://www.wwe.com/f/styles/og_image/public/2025/02/dchirr2025_10_ntwk_rev_1--974e9a1eedb67780b0eb68602c12e01b.jpg"; const BOOKER_T_URL = "https://411mania.com/wp-content/uploads/2020/02/King-Booker-T-645x370.jpg"; const ALEXA_BLISS_URL = "https://www.wrestlinginc.com/img/gallery/how-many-title-reigns-wwes-alexa-bliss-has-had/l-intro-1749579655.jpg"; const R_TRUTH_URL = "https://www.vice.com/wp-content/uploads/sites/2/2025/06/r-truth-released-by-wwe.jpg?w=780"; const LIV_MORGAN_URL = "https://cdn1.slamwrestling.net/uploads/content/1761300137610804943/Liv-Morgan-WWE.jpg"; const EDDIE_GUERRERO_URL = "https://substackcdn.com/image/fetch/$s_!Aw8k!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F44bd37a0-2ae3-4986-a63d-25e6764c0380_1200x675.jpeg"; const NAOMI_URL = "https://media-cldnry.s-nbcnews.com/image/upload/newscms/2017_07/1903391/elim_02122017hmm_4866.jpg"; const CODY_RHODES_URL = "https://scontent-lax3-2.xx.fbcdn.net/v/t39.30808-6/485406971_1001776545391195_5486286255512203313_n.jpg?stp=dst-jpg_p526x296_tt6&_nc_cat=106&ccb=1-7&_nc_sid=7b2446&_nc_ohc=7lZW_0ZUOz0Q7kNvwH7Gng0&_nc_oc=AdpMZeJB1rrKmdeH4vzNbyQoPsGghaIjxHO6Ytn8rqfoP7veQNHAcrA3aMxTuDK5RkGMlmwpZzPPUyOt_udkespT&_nc_zt=23&_nc_ht=scontent-lax3-2.xx&_nc_gid=gw9z0F9HoK0jn1OIFUA9VA&_nc_ss=7a389&oh=00_Af3mLJDpNnS_eTpXL0ZNuHlUIuk9EPlr6SRJ5obJDZKYsQ&oe=69E8ADBB"; const IYO_SKY_URL = "https://www.wwe.com/f/styles/gallery_img_l/public/all/2024/04/167_WM40_04072024AT_15212--2847e9df40954600bea40ca0762bb3cc.jpg";

// This is an array of objects that have wrestler information
let wrestlers = [
  {
    name: "John Cena",
    image: JOHN_CENA_URL,
    facts: ["17-time world champion", "Uses Attitude Adjustment", "Hollywood actor", "Championships: 17"]
  },
  { name: "Stephanie McMahon", image: STEPHANIE_MCMAHON_URL, facts: ["WWE executive", "On-screen authority figure", "Key part of WWE business side", "Championships: 1"] }, { name: "CM Punk", image: CM_PUNK_URL, facts: ["434-day WWE Champion", "Uses GTS finisher", "Pipe Bomb promo legend", "Championships: 7"] }, { name: "AJ Lee", image: AJ_LEE_URL, facts: ["3-time Divas Champion", "Black Widow submission", "Revolutionized women’s division", "Championships: 3"] }, { name: "Bryan Danielson", image: BRYAN_DANIELSON_URL, facts: ["YES Movement leader", "Technical wrestling expert", "Former world champion", "Championships: 5"] }, { name: "Becky Lynch", image: BECKY_LYNCH_URL, facts: ["The Man persona", "Main-evented WrestleMania", "Multiple-time champion", "Championships: 7"] }, { name: "Randy Orton", image: RANDY_ORTON_URL, facts: ["Legend Killer", "RKO finisher", "Multiple-time world champion", "Championships: 14"] }, { name: "Rhea Ripley", image: RHEA_RIPLEY_URL, facts: ["Dominant powerhouse", "Member of Judgment Day", "Women’s world champion", "Championships: 5"] }, { name: "The Rock", image: THE_ROCK_URL, facts: ["Charismatic icon", "Hollywood superstar", "Multiple-time WWE Champion", "Championships: 10"] }, { name: "Sasha Banks", image: SASHA_BANKS_URL, facts: ["The Boss", "Trailblazer for women’s wrestling", "Multiple championships", "Championships: 6"] }, { name: "Rey Mysterio", image: REY_MYSTERIO_URL, facts: ["Lucha libre legend", "619 finisher", "Hall of Famer", "Championships: 11"] }, { name: "Bayley", image: BAYLEY_URL, facts: ["Role model gimmick", "Grand Slam Champion", "Leader of Damage CTRL", "Championships: 6"] }, { name: "Sheamus", image: SHEAMUS_URL, facts: ["Celtic Warrior", "Brogue Kick finisher", "Multiple-time champion", "Championships: 4"] }, { name: "Bianca Belair", image: BIANCA_BELAIR_URL, facts: ["EST of WWE", "Incredible strength", "Women’s champion", "Championships: 3"] }, { name: "Kofi Kingston", image: KOFI_KINGSTON_URL, facts: ["KofiMania moment", "Member of New Day", "Former WWE Champion", "Championships: 1"] }, { name: "Nikki Bella", image: NIKKI_BELLA_URL, facts: ["Longest Divas Champion reign", "Reality TV star", "Hall of Famer", "Championships: 2"] }, { name: "Booker T", image: BOOKER_T_URL, facts: ["5-time WCW Champion", "Spinaroonie", "Hall of Famer", "Championships: 6"] }, { name: "Alexa Bliss", image: ALEXA_BLISS_URL, facts: ["Multiple-time champion", "Dark persona era", "Fan favorite", "Championships: 5"] }, { name: "R-Truth", image: R_TRUTH_URL, facts: ["Comedy legend", "24/7 Champion", "Entertaining personality", "Championships: 2"] }, { name: "Liv Morgan", image: LIV_MORGAN_URL, facts: ["Underdog story", "Fan favorite", "Women’s champion", "Championships: 2"] }, { name: "Eddie Guerrero", image: EDDIE_GUERRERO_URL, facts: ["Lie, Cheat, Steal", "Technical master", "Hall of Famer", "Championships: 1"] },
  {
    name: "Naomi", image: NAOMI_URL, facts: ["Glow entrance", "Athletic style", "Women’s champion", "Championships: 0"]
  },
  {
    name: "Cody Rhodes", image: CODY_RHODES_URL, facts: ["American Nightmare", "Story finisher", "Top WWE star", "Championships: 6"] },
  { name: "Iyo Sky", image: IYO_SKY_URL, facts: ["High-flying style", "Damage CTRL member", "Women’s champion", "Championships: 3"] }
];

// This function adds cards the page to display the data in the array
function showCards() {
  const cardContainer = document.getElementById("card-container");
  cardContainer.innerHTML = "";
  const templateCard = document.querySelector(".card");

  for (let i = 0; i < wrestlers.length; i++) {
    let wrestler = wrestlers[i];

    const nextCard = templateCard.cloneNode(true);
    nextCard.addEventListener("click", function () {
    if (selectedIndex === i) {
      selectedIndex = -1; // unselect if clicked again
    } else {
      selectedIndex = i; // select this card
    }

    highlightSelectedCard();
    });

    editCardContent(nextCard, wrestler);
    cardContainer.appendChild(nextCard);
  }
}

// card contents for each card on the web page are done here where we structure
// each card as a block. thats the shape.
// next is the wrestler name
// then display the image of the wrestler is what comes next.
// the following combines the element components of the card and the for loop
// gets the string that are the facts of the wrestlers
function editCardContent(card, wrestler) {
  card.style.display = "block";

  const cardHeader = card.querySelector("h2");
  cardHeader.textContent = wrestler.name;

  const cardImage = card.querySelector("img");
  cardImage.src = wrestler.image;
  cardImage.alt = wrestler.name + " Poster";

  const bulletPoints = card.querySelectorAll("li");
  for (let i = 0; i < bulletPoints.length; i++) {
    bulletPoints[i].textContent = wrestler.facts[i];
  }
}

// This calls the addCards() function when the page is first loaded
// The functionality of removing the card
function removeCard() {
  if (selectedIndex === -1) {
    alert("Please select a card first");
    return;
  }

  lastRemovedWrestler = wrestlers[selectedIndex];
  lastRemovedIndex = selectedIndex;

  wrestlers.splice(selectedIndex, 1);
  selectedIndex = -1;
  showCards();
}

// This does the undoing of remove. It will only allow one. If there is nothing on the "queue", then we will print a message
function undoRemoveCard() {
  if (lastRemovedWrestler === null) {
    alert("There is nothing to undo.");
    return;
  }

  wrestlers.splice(lastRemovedIndex, 0, lastRemovedWrestler);

  lastRemovedWrestler = null;
  lastRemovedIndex = -1;
  showCards();
}

// we will compare each wrestlers name and we use the localeCompare. this is a built in function
// that will consider regional spellings and do the right operations
function sortByLastName() {
  wrestlers.sort((a, b) => {
    const lastA = a.name.split(" ").pop();
    const lastB = b.name.split(" ").pop();

    return lastA.localeCompare(lastB);
  });

  showCards();
}

// here we are sorting based on the number of championships. the tricky part is that there
// is an array of objects and each object itself has an array of strings and we are specifically
// getting the championship number. more in depth comments inside.
function sortByChampionship() {
  wrestlers.sort((a, b) => {
    /*
    the approach here is that we have an array of objects that contain the wrestlers
    information and with the compartments it has, there is one compartment that has an 
    array of string and we specifically need to get the last digits.

    use the parseInt function and this is what it is doing
    a.facts gets the array called facts in the object
    
    then it goes to the last element in the array because it gets the size of it minus 1

    then we are going to split the last element into two strings when it finds ':'
    the [1] means take the second one because it has the int.

    ex: Championship: 5 becomes -> "Championship" "5" and the [1] means take the "5"

    now we have return champA - champB

    if we get a negative, then A comes first. if its positive, B comes first
    */
    const champA = parseInt(a.facts[a.facts.length - 1].split(": ")[1]);
    const champB = parseInt(b.facts[b.facts.length - 1].split(": ")[1]);

    return champB- champA;
  });

  showCards();
}
// simple getter function
function getImageURL(title) {
  if (title === "John Cena") {
    return JOHN_CENA_URL;
  } else if (title === "Stephanie McMahon") {
    return STEPHANIE_MCMAHON_URL;
  } else if (title === "CM Punk") {
    return CM_PUNK_URL;
  } else if (title === "AJ Lee") {
    return AJ_LEE_URL;
  } else if (title === "Bryan Danielson") {
    return BRYAN_DANIELSON_URL;
  } else if (title === "Becky Lynch") {
    return BECKY_LYNCH_URL;
  } else if (title === "Randy Orton") {
    return RANDY_ORTON_URL;
  } else if (title === "Rhea Ripley") {
    return RHEA_RIPLEY_URL;
  } else if (title === "The Rock") {
    return THE_ROCK_URL;
  } else if (title === "Sasha Banks") {
    return SASHA_BANKS_URL;
  } else if (title === "Rey Mysterio") {
    return REY_MYSTERIO_URL;
  } else if (title === "Bayley") {
    return BAYLEY_URL;
  } else if (title === "Sheamus") {
    return SHEAMUS_URL;
  } else if (title === "Bianca Belair") {
    return BIANCA_BELAIR_URL;
  } else if (title === "Kofi Kingston") {
    return KOFI_KINGSTON_URL;
  } else if (title === "Nikki Bella") {
    return NIKKI_BELLA_URL;
  } else if (title === "Booker T") {
    return BOOKER_T_URL;
  } else if (title === "Alexa Bliss") {
    return ALEXA_BLISS_URL;
  } else if (title === "R-Truth") {
    return R_TRUTH_URL;
  } else if (title === "Liv Morgan") {
    return LIV_MORGAN_URL;
  } else if (title === "Eddie Guerrero") {
    return EDDIE_GUERRERO_URL;
  } else if (title === "Naomi") {
    return NAOMI_URL;
  } else if (title === "Cody Rhodes") {
    return CODY_RHODES_URL;
  } else if (title === "Iyo Sky") {
    return IYO_SKY_URL;
  }

  return "";
} 

// when we click the card, this will trigger a blue color around the border
function highlightSelectedCard() {
  const cards = document.querySelectorAll(".card");

  cards.forEach((card, index) => {
    if (card.style.display === "none") {
      return;
    }

    if (index === selectedIndex) {
      card.style.border = "5px solid #51c4d4";
    } else {
      card.style.border = "";
    }
  });
}


document.getElementById("search-input").addEventListener("input", searchCards);
showCards();


function searchCards() {

  const searchInput = document.getElementById("search-input");
  const searchInputLowercase = searchInput.value.toLowerCase();

  // if search is empty, just show everything
  if (searchInputLowercase === "") {
    showCards();
    return;
  }

  const cardContainer = document.getElementById("card-container");
  cardContainer.innerHTML = "";
  const templateCard = document.querySelector(".card");

  for (let i = 0; i < wrestlers.length; i++) {
    let wrestler = wrestlers[i];

    if (wrestler.name.toLowerCase().includes(searchInputLowercase)) {
      const nextCard = templateCard.cloneNode(true);
      nextCard.addEventListener("click", function () {
        if (selectedIndex === i) {
          selectedIndex = -1;
        } else {
          selectedIndex = i;
        }
      });

      editCardContent(nextCard, wrestler);
      cardContainer.appendChild(nextCard);
    }
  }
}
