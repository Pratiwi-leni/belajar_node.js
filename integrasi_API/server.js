require('dotenv').config();
const express = require('express');
const cors = require('cors');
const db = require('./database.js');
const app = express();
const port = process.env.PORT || 3100;
app.use(cors());

// const port = 3100;

//middleware data
app.use(express.json());

//dummy data (id,title,director,year)
// let movies = [
//     { id: 1, title: 'LOTR', director: 'Peter Jackson', year: 1999 },
//     { id: 2, title: 'avenger', director: 'Peter Jackson', year: 2010 },
//     { id: 3, title: 'spiderman-', director: 'Peter Jackson', year: 2004 },
// ];

let director = [
    { id: 1, name: 'Peter Jackson' },
    { id: 2, name: 'Peter Jackson' },
    { id: 3, name: 'Peter Jackson' },
];

// console.log(movies);



// app.get('/', (req, res) => {
//     res.send('Selamat Datang diserver Node.js Tahap awal, terimakasih');
// });


app.get('/status', (req, res) => {
        res.json({
            status: 'OK',
            message: 'Server is running',
            timestamp: new Date()
        });
    }


);

app.get('/movies', (req, res) => {
    const sql = "SELECT * FROM movies ORDER BY id ASC  ";
    db.all(sql, [], (err, rows) => {
        if (err) {
            return res.status(400).json({ "error": err.message });
        }
        res.json(rows);
    });

});
//handle 404
app.use((req, res) => {
    res.status(404).json({ error: "Route not found" });
});

//information server listening
app.listen(port, () => {
    console.log('Server Running on localhost:  ${port}');
});










































//app.get('/movies', (req, res) => {
   // res.json(movies);
//});


//app.get('/movies/:id', (req, res) => {
  //  const movie = movies.find(m => m.id === parseInt(req.params.id));
    //if (movie) {
      //  res.json(movie);
    //}
    //else {
      //  res.status(404).send('Movie not found');
    //}
//});


// POST /movies - Membuat film baru
//app.post('/movies', (req, res) => {
  //  const { title, director, year } = req.body || {};
    //if (!title || !director || !year) {
      //  return res.status(400).json({ error: 'Title, director, and year wajib diisi' });
    //}
    //const newMovie = { id: movies.length + 1, title, director, year };
    //movies.push(newMovie);
    //res.status(201).json(newMovie);
//});

// PUT /movies/:id - Memperbarui film berdasarkan ID
//app.put('movies/:id', (req, res) => {
  //  const id = nnpint(req.params.id);
    //const movieIndex = movies.findIndex(m => m.id === id);
    //if (movieIndex === -1) {
      //  return res.status(404).json({ error: 'Movie not found' });
    //}
    //const { title, director, year } = req.body || {};
    //const updatedMovie = { id, title, director, year };
    //movies[movieIndex] = updatedMovie;
    //res.json(updatedMovie);
//});

// DELETE /movies/:id - Menghapus film berdasarkan ID
//app.delete('/movies/:id', (req, res) => {
  //  const id = parseInt(req.params.id);
    //const movieIndex = movies.findIndex(m => m.id === id);
    //if (movieIndex === -1) {
      //  return res.status(404).json({ error: 'Movie tidak ditemukan' });
    //}
    //movies.splice(movieIndex, 1);
    //res.status(204).send();
//});


//let directors = [
 // { id: 1, name: 'Leni Ayu Pratiwi', birthYear: 1999 },
  //{ id: 2, name: 'husnul alisa', birthYear: 1980 },
  //{ id: 3, name: 'Agatha', birthYear: 2003 }
//];

//app.get('/directors', (req, res) => {
  //res.json(directors);
//});

//app.get('/directors/:id', (req, res) => {
  //const id = parseInt(req.params.id);
  //const director = directors.find(d => d.id === id);

  //if (!director) {
    //return res.status(404).json({ error: 'Director tidak ditemukan' });
  //}

  //res.json(director);
//});




//app.post('/directors', (req, res) => {
  //const { name, birthYear } = req.body || {};

  //if (!name || !birthYear) {
//     return res.status(400).json({ error: 'name dan birthYear wajib diisi' });
//   }

//   const newDirector = {
//     id: directors.length ? directors[directors.length - 1].id + 1 : 1,
//     name,
//     birthYear
//   };

//   directors.push(newDirector);
//   res.status(201).json(newDirector);
// });

// app.put('/directors/:id', (req, res) => {
//   const id = parseInt(req.params.id);
//   const directorIndex = directors.findIndex(d => d.id === id);

//   if (directorIndex === -1) {
//     return res.status(404).json({ error: 'Director tidak ditemukan' });
//   }

//   const { name, birthYear } = req.body || {};

//   if (!name || !birthYear) {
//     return res.status(400).json({ error: 'name dan birthYear wajib diisi' });
//   }

//   const updatedDirector = { id, name, birthYear };
//   directors[directorIndex] = updatedDirector;
//   res.json(updatedDirector);
// });

// app.delete('/directors/:id', (req, res) => {
//   const id = parseInt(req.params.id);
//   const directorIndex = directors.findIndex(d => d.id === id);

//   if (directorIndex === -1) {
//     return res.status(404).json({ error: 'Director tidak ditemukan' });
//   }

//   directors.splice(directorIndex, 1);
//   res.status(204).send();
// });

// app.listen(port, () => {
// console.log(`Serve Running on ${port}`);
// });









//const express = require('express');
//const app = express();
//const port = 3100;

 //midleware data
//app.use(express.json());


//dummy data
//let movies = [
 //   {id: 1, title: 'LOTR', director: 'Peter Jacksn', year: 1999 },
//    {id: 2, title: 'avenger', director: 'Peter Jackson', year: 2010 },
//    {id: 3, title: 'spidermen', director: 'Peter Jackson', year: 2004 },
//];

//console.log(movies);

//app.get('/', (req, res) => {
//    res.send('Selamat Datang diserver Node.js Tahap awal, terimakasih');
//});

//app.get('/movies/', (req, res) => {
//    res.json(movies);
//});

//app.get('/movies/:id', (req, res) => {
//const movie = movies.find(m => m.id === parseInt(req.params.id)); 
//if (movie) {
  //  res.json(movie);
//}else {
  //  res.status(404).send('Movie not found');
//}
//});

// di bawah app.use(cors());
//app.use(express .json());

// di bawah deklarasi PORT
//let idSeq = 3; // mulai dari id berikutnya yang tersedia


// POST /movies - Membuat film baru
//app.post('/movies', (req, res) => {
   // const {title, director, year} = req.body || {};
    //if (!title || !director || !year) {
      //  return res.status(400).json({error: 'title, director, year wajib diisi'});
    //}
    //const newMovie = { id: ++idSeq, title, director, year };
    //movies.push(newMovie);
    //res.status(201).json(newMovie);
//});


// PUT /movies/:id - Memperbarui data film
//app.put('/movies/:id', (req, res) => {
  //const id = Number(req.params.id);
  //const movieIndex = movies.findIndex(m => m.id === id);

  //if (movieIndex === -1) {
    //return res.status(404).json({ error: 'Movie tidak ditemukan' });
  //}

  //const { title, director, year } = req.body || {};
  //const updatedMovie = { id, title, director, year };
  //movies[movieIndex] = updatedMovie;
  //res.json(updatedMovie);
//});

// DELETE /movies/:id - Menghapus film
//app.delete('/movies/:id', (req, res) => {
  //const id = Number(req.params.id);
  //const movieIndex = movies.findIndex(m => m.id === id);

  //if (movieIndex === -1) {
    //return res.status(404).json({ error: 'Movie tidak ditemukan' });
  //}

  //movies.splice(movieIndex, 1);
  //res.status(204).send();
//});



//app.listen(port, () => {
  //  console.log(`Serve Running on ${port}`);
//});