// Crear la clase libro con sus propiedades y metodos
class Libro {
    // Propiedades
    constructor(titulo, autor, isbn) {
        this.titulo = titulo,
        this.autor = autor,
        this.isbn = isbn,
        this._prestado = false
    }

    // Metodos para prestar el libro
        // Cambi el estado del libro a prestado
    prestar() {
        if (!this._prestado) {
            this._prestado = true
        } else {
            console.log("Libro no disponible. El libro se ha prestado");
        }
    }

        // Cambia el estado del libro a disponible
    devolver() {
        if (this._prestado) {
            this._prestado = false;

            console.log(`El libro ${this.titulo} ${this.autor} - Devuelto correctamente`)

            console.log("=======================================================================================")
        } else {
            console.log("El libro ya se ecuentra disponible");
        }
    }

        // Devuelve el estado del libro("Prestado" o "Disponible")
    getEstado() {
        return this._prestado ? "Prestado" : "Disponible"
    }
}

class Biblioteca {
    constructor(nombre) {
        this.nombre = nombre;
        this.libros = [];
    }

    // Metodos
        // Añade un libro a la colleción de la biblioteca
    agregarLibro(libro) {
        if (libro) {
            this.libros.push(libro)
            console.log(`El libro ${libro.titulo} ${libro.autor} - Agregado correctamente`)
            
            console.log("=======================================================================================")
        } else {
            confirm.log("Error al agregar el libro")
        }
    }

        // Buscar un libro en la colección usando el ISBN
    buscarPorISBN(isbn) {
        return this.libros.find(libro => libro.isbn === isbn);
    }

        // Preta un libro especifico utilizando el ISBN
    prestarLibro(isbn) {
        // buscamos el libro
        const libro = this.buscarPorISBN(isbn); // busqueda por isbn
        if (libro) {
            libro.prestar(); // si el libro existe, y no esta pretado, se presta
        } else {
            console.log("Libro no disponible")
        }
    }

        // Devuelve el libro por medio de su ISNB
    devolverLibro(isbn) {
        const libro = this.buscarPorISBN(isbn);
        if (libro) {
            libro.devolver(); // si el libro existe, se devuelve
        } else {
            console.log("Libro no encontrado");
        }
    }

        // Muestra todos los libros y sus estados (prestado o disponible)
    mostrarLibros() {
        this.libros.forEach(libro => {
            console.log(`El libro ${libro.titulo} ${libro.autor} - Estado: ${libro.getEstado()}`)
                console.log("=======================================================================================")
        });
    }
}


// poner a prueba
    // Crear una biblioteca
const biblioca = new Biblioteca(" Biblioteca Central");

    // crear algunos libros 
const libro1 = new Libro("La huésped", "Stephanie Meyer", "54321");
const libro2 = new Libro("La otra ventana", "ángela C. Ionescu", "98765");
const libro3 = new Libro("Scusa ma ti chiamo aamore", "Federico Moccia", "12345");
const libro4 = new Libro("Ho voglia di te", "Federico Moccia", "19865");


    console.log("=================================================")
    // Agregar los libros
    biblioca.agregarLibro(libro1);
    biblioca.agregarLibro(libro2);
    biblioca.agregarLibro(libro3);
    biblioca.agregarLibro(libro4);

    
 
    // Prestar libros
    biblioca.prestarLibro("98765");
    biblioca.prestarLibro("12345");
    biblioca.prestarLibro("54321");
    biblioca.prestarLibro("19865");

    
 
    // Devolver libro
    biblioca.devolverLibro("98765");
    biblioca.devolverLibro("19865");


    // Mostrar los libros 
    biblioca.mostrarLibros();
