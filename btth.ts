class Book{
    id:number;
    title: string;
    author: string;
    year: number;

    constructor(id: number, title: string, author: string, year: number) {
        this.id = id;
        this.title = title;
        this.author = author;
        this.year = year;
    }
}
class TextBook extends Book{

}
class Library<T extends Book>{
    books: T[]=[];
    addBook(book:T):void{
        this.books.push(book);
    }
    getBookById(id:number): T | undefined {
        return this.books.find((book)=>book.id===id);
    }
    removeBook(id:number):void{
        this.books = this.books.filter((book)=>book.id !== id);
    }
    updateBook(id:number,updateBook: T):void{
        let book =this.books.find((book)=> book.id === id);
        book = updateBook;
    }
    
}

let library = new Library<TextBook>()