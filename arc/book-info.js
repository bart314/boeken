export function update_book_info(book) {
    const panel = document.querySelector("#book-info")

    if (!book) {
        panel.innerHTML = "<p>Selecteer een boek</p>"
        return
    }

    console.log(book.cover)
    panel.innerHTML = `
      <a href="../${book.link}">
        <h1>${book.titel}</h1>
        <p>${book.auteur}</p>
        <img src="../${book.cover}" alt="">
      </a>
    `;
}