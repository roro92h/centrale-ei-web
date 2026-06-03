import typeorm from 'typeorm';

const Movie = new typeorm.EntitySchema({
    name: 'Movie',
    columns: {
        id: {
            primary: true,
            type: Number,
            generated: true,
        },
        title: {type: String },
        release_date : { type: Date , nullable : true  },
        language : { type: String , nullable : true },
        synopsis : { type: String , nullable : true },
        poster_path : { type: String, nullable : true},
    }
});

export default Movie;
