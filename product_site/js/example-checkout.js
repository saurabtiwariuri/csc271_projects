// Saurab Tiwari 
// Friday, October 31st, 2026
// This file contains the Javascript used in the checkoutExample.html page.

// Friday, November 11th, 2026
// Added two functions that reduce repetition and make the code more readable.

// Friday, December 4th, 2026
// Added a constructor to create book listing objects and added two example listings to the page.

// In-line suggestions were used to help make comments on my code.

// Function to round a number to two decimal places.
function roundToTwoDecimals(number) {
    var roundedNumber = Number(number.toFixed(2));
    return roundedNumber;
}
// Function to calculate the total price including tax.
function calculateTotal(price, taxRate) {
    let tax = roundToTwoDecimals(price * taxRate);
    return price + tax;
}

// Constructor for a book listing on Recyclopedia.
function BookListing(title, sellerName, price, msrp, taxRate) {
    this.title = title;
    this.sellerName = sellerName;
    this.price = price;
    this.msrp = msrp;
    this.taxRate = taxRate;

    // Function to calculate the tax for the listing.
    this.calculateTax = function () {
        return roundToTwoDecimals(this.price * this.taxRate);
    };

    // Function to calculate the total price including tax.
    this.getTotal = function () {
        return calculateTotal(this.price, this.taxRate);
    };

    // Function to calculate the savings percentage compared to the MSRP.
    this.calculateSavingsPercent = function () {
        return (this.msrp - this.getTotal()) / this.msrp * 100;
    };

}

// Creating two listing objects with different values.
let listing1 = new BookListing("Algorithms", "Kiren Twinkleburger", 25.99, 35.99, 0.07);
let listing2 = new BookListing("How to Talk to Your Cat About Gun Safety", "Kiren Twinkleburger", 4.99, 14.99, 0.07);


// Choosing which listing this page shows (the second page has the id listing2-page on its body).
let listing = listing1;
let otherListing = listing2;
if (document.body.id === "listing2-page") {
    listing = listing2;
    otherListing = listing1;
}

// Creating variables / setting them.
let bookTitle = listing.title;
let sellerName = listing.sellerName;

let price = listing.price;
let taxRate = listing.taxRate;

// Calculating tax and total.
let tax = listing.calculateTax();
let total = listing.getTotal();
let msrp = listing.msrp;


// Creating variables and setting them using DOM.
let pageHeading = document.getElementsByTagName("h1");
let titleElement = document.getElementById("book-title");
let amountElements = document.getElementsByClassName("amount");
let totalElement = document.querySelector("#total");
let sellerElement = document.querySelector("#seller-note");
let msrpElement = document.querySelector("#msrp-price");


// Setting header and book title.
pageHeading[0].textContent = "Recyclopedia Checkout";
titleElement.textContent = "Book Title: " + bookTitle;
// Showing price and tax to the user.
amountElements[0].textContent = "Price: $" + price.toFixed(2);
amountElements[1].textContent = "Tax: $" + tax.toFixed(2);
// Showing the sellers name and the total price.
msrpElement.innerHTML = "<strong> MSRP: </strong>$" + msrp.toFixed(2);
sellerElement.innerHTML = "<strong> Sold by: </strong>" + sellerName;
totalElement.innerHTML = "<strong>Total: $" + total.toFixed(2) + "</strong>";

// Showing the second listing in the "more listings" list

let dealMessageElement = document.querySelector("#deal-message");

let savings = listing.calculateSavingsPercent();

if(savings > 30){
    dealMessageElement.innerHTML = "You'll save over 30% off the MSRP price!"
}
else if(savings > 20){
    dealMessageElement.innerHTML = "You'll save over 20% off the MSRP price!"
}
else if(savings > 10){
    dealMessageElement.innerHTML = "You'll save over 10% off the MSRP price!"
}
else if(savings > 5){
    dealMessageElement.innerHTML = "You'll save over 5% off the MSRP price!"
}
else{
    dealMessageElement.innerHTML = "";
}